import { Hono } from 'hono'
import {
  getApiV1ConstAlarmDefsHandler,
  getApiV1ConstApChannelsHandler,
  getApiV1ConstApLedStatusHandler,
  getApiV1ConstApplicationsHandler,
  getApiV1ConstCallEventsHandler,
  getApiV1ConstClientEventsHandler,
  getApiV1ConstCountriesHandler,
  getApiV1ConstDefaultGatewayConfigHandler,
  getApiV1ConstDeviceEventsHandler,
  getApiV1ConstDeviceModelsHandler,
  getApiV1ConstInsightMetricsHandler,
  getApiV1ConstLanguagesHandler,
  getApiV1ConstMxedgeEventsHandler,
  getApiV1ConstMxedgeModelsHandler,
  getApiV1ConstSystemEventsHandler,
  getApiV1ConstTrafficTypesHandler,
  getApiV1InstallerOrgsOrgIdAlarmtemplatesHandler,
  getApiV1InstallerOrgsOrgIdDeviceprofilesHandler,
  getApiV1InstallerOrgsOrgIdDevicesHandler,
  postApiV1InstallerOrgsOrgIdDevicesHandler,
  putApiV1InstallerOrgsOrgIdDevicesDeviceMacHandler,
  deleteApiV1InstallerOrgsOrgIdDevicesDeviceMacHandler,
  postApiV1InstallerOrgsOrgIdDevicesDeviceMacLocateHandler,
  postApiV1InstallerOrgsOrgIdDevicesDeviceMacUnlocateHandler,
  postApiV1InstallerOrgsOrgIdDevicesDeviceMacImageNameHandler,
  deleteApiV1InstallerOrgsOrgIdDevicesDeviceMacImageNameHandler,
  getApiV1InstallerOrgsOrgIdRftemplatesHandler,
  getApiV1InstallerOrgsOrgIdSecpoliciesHandler,
  getApiV1InstallerOrgsOrgIdSitegroupsHandler,
  getApiV1InstallerOrgsOrgIdSitesHandler,
  putApiV1InstallerOrgsOrgIdSitesSiteNameHandler,
  getApiV1InstallerOrgsOrgIdSitesSiteNameMapsHandler,
  postApiV1InstallerOrgsOrgIdSitesSiteNameMapsImportHandler,
  putApiV1InstallerOrgsOrgIdSitesSiteNameMapsMapIdHandler,
  postApiV1InstallerOrgsOrgIdSitesSiteNameMapsMapIdHandler,
  deleteApiV1InstallerOrgsOrgIdSitesSiteNameMapsMapIdHandler,
  getApiV1InstallerSitesSiteNameOptimizeHandler,
  postApiV1InviteVerifyTokenHandler,
  postApiV1LoginHandler,
  postApiV1LoginLookupHandler,
  getApiV1LoginOauthProviderHandler,
  postApiV1LoginOauthProviderHandler,
  deleteApiV1LoginOauthProviderHandler,
  postApiV1LoginTwoFactorHandler,
  postApiV1LogoutHandler,
  postApiV1MobileVerifySecretHandler,
  postApiV1MspsHandler,
  getApiV1MspsMspIdHandler,
  putApiV1MspsMspIdHandler,
  deleteApiV1MspsMspIdHandler,
  getApiV1MspsMspIdAdminsHandler,
  getApiV1MspsMspIdAdminsAdminIdHandler,
  putApiV1MspsMspIdAdminsAdminIdHandler,
  deleteApiV1MspsMspIdAdminsAdminIdHandler,
  postApiV1MspsMspIdClaimHandler,
  getApiV1MspsMspIdInsightsMetricHandler,
  getApiV1MspsMspIdInventoryDeviceMacHandler,
  postApiV1MspsMspIdInvitesHandler,
  putApiV1MspsMspIdInvitesInviteIdHandler,
  deleteApiV1MspsMspIdInvitesInviteIdHandler,
  getApiV1MspsMspIdLicensesHandler,
  putApiV1MspsMspIdLicensesHandler,
  postApiV1MspsMspIdLogoHandler,
  deleteApiV1MspsMspIdLogoHandler,
  getApiV1MspsMspIdLogsHandler,
  getApiV1MspsMspIdLogsCountHandler,
  getApiV1MspsMspIdOrggroupsHandler,
  postApiV1MspsMspIdOrggroupsHandler,
  getApiV1MspsMspIdOrggroupsOrggroupIdHandler,
  putApiV1MspsMspIdOrggroupsOrggroupIdHandler,
  deleteApiV1MspsMspIdOrggroupsOrggroupIdHandler,
  getApiV1MspsMspIdOrgsHandler,
  putApiV1MspsMspIdOrgsHandler,
  postApiV1MspsMspIdOrgsHandler,
  getApiV1MspsMspIdOrgsSearchHandler,
  getApiV1MspsMspIdOrgsOrgIdHandler,
  getApiV1MspsMspIdSearchHandler,
  getApiV1MspsMspIdSsorolesHandler,
  postApiV1MspsMspIdSsorolesHandler,
  putApiV1MspsMspIdSsorolesSsoroleIdHandler,
  deleteApiV1MspsMspIdSsorolesSsoroleIdHandler,
  getApiV1MspsMspIdSsosHandler,
  postApiV1MspsMspIdSsosHandler,
  putApiV1MspsMspIdSsosSsoIdHandler,
  deleteApiV1MspsMspIdSsosSsoIdHandler,
  getApiV1MspsMspIdSsosSsoIdFailuresHandler,
  getApiV1MspsMspIdSsosSsoIdMetadataHandler,
  getApiV1MspsMspIdSsosSsoIdMetadataXmlHandler,
  getApiV1MspsMspIdStatsLicensesHandler,
  getApiV1MspsMspIdStatsOrgsHandler,
  getApiV1MspsMspIdTicketsHandler,
  getApiV1MspsMspIdTicketsCountHandler,
  postApiV1OrgsHandler,
  getApiV1OrgsOrgIdHandler,
  putApiV1OrgsOrgIdHandler,
  deleteApiV1OrgsOrgIdHandler,
  getApiV1OrgsOrgId128routersRegisterCmdHandler,
  getApiV1OrgsOrgIdAdminsHandler,
  putApiV1OrgsOrgIdAdminsAdminIdHandler,
  deleteApiV1OrgsOrgIdAdminsAdminIdHandler,
  postApiV1OrgsOrgIdAlarmsAckHandler,
  postApiV1OrgsOrgIdAlarmsAckAllHandler,
  getApiV1OrgsOrgIdAlarmsCountHandler,
  getApiV1OrgsOrgIdAlarmsSearchHandler,
  postApiV1OrgsOrgIdAlarmsUnackHandler,
  postApiV1OrgsOrgIdAlarmsUnackAllHandler,
  postApiV1OrgsOrgIdAlarmsAlarmIdAckHandler,
  getApiV1OrgsOrgIdAlarmtemplatesHandler,
  postApiV1OrgsOrgIdAlarmtemplatesHandler,
  postApiV1OrgsOrgIdAlarmtemplatesSuppressHandler,
  getApiV1OrgsOrgIdAlarmtemplatesAlarmtemplateIdHandler,
  putApiV1OrgsOrgIdAlarmtemplatesAlarmtemplateIdHandler,
  deleteApiV1OrgsOrgIdAlarmtemplatesAlarmtemplateIdHandler,
  getApiV1OrgsOrgIdApitokensHandler,
  postApiV1OrgsOrgIdApitokensHandler,
  getApiV1OrgsOrgIdApitokensApitokenIdHandler,
  putApiV1OrgsOrgIdApitokensApitokenIdHandler,
  deleteApiV1OrgsOrgIdApitokensApitokenIdHandler,
  getApiV1OrgsOrgIdAptemplatesHandler,
  postApiV1OrgsOrgIdAptemplatesHandler,
  getApiV1OrgsOrgIdAptemplatesAptemplateIdHandler,
  putApiV1OrgsOrgIdAptemplatesAptemplateIdHandler,
  deleteApiV1OrgsOrgIdAptemplatesAptemplateIdHandler,
  getApiV1OrgsOrgIdAssetfiltersHandler,
  postApiV1OrgsOrgIdAssetfiltersHandler,
  getApiV1OrgsOrgIdAssetfiltersAssetfilterIdHandler,
  putApiV1OrgsOrgIdAssetfiltersAssetfilterIdHandler,
  deleteApiV1OrgsOrgIdAssetfiltersAssetfilterIdHandler,
  getApiV1OrgsOrgIdAssetsHandler,
  postApiV1OrgsOrgIdAssetsHandler,
  postApiV1OrgsOrgIdAssetsImportHandler,
  getApiV1OrgsOrgIdAssetsAssetIdHandler,
  putApiV1OrgsOrgIdAssetsAssetIdHandler,
  deleteApiV1OrgsOrgIdAssetsAssetIdHandler,
  getApiV1OrgsOrgIdCallEventsCountHandler,
  getApiV1OrgsOrgIdCallEventsSearchHandler,
  getApiV1OrgsOrgIdCertHandler,
  postApiV1OrgsOrgIdCertRegenerateHandler,
  postApiV1OrgsOrgIdClaimHandler,
  getApiV1OrgsOrgIdClientsCountHandler,
  getApiV1OrgsOrgIdClientsEventsSearchHandler,
  getApiV1OrgsOrgIdClientsSearchHandler,
  getApiV1OrgsOrgIdClientsSessionsCountHandler,
  getApiV1OrgsOrgIdClientsSessionsSearchHandler,
  postApiV1OrgsOrgIdCloneHandler,
  getApiV1OrgsOrgIdCrlHandler,
  postApiV1OrgsOrgIdCrlTruncateHandler,
  getApiV1OrgsOrgIdDeviceprofilesHandler,
  postApiV1OrgsOrgIdDeviceprofilesHandler,
  getApiV1OrgsOrgIdDeviceprofilesDeviceprofileIdHandler,
  putApiV1OrgsOrgIdDeviceprofilesDeviceprofileIdHandler,
  deleteApiV1OrgsOrgIdDeviceprofilesDeviceprofileIdHandler,
  postApiV1OrgsOrgIdDeviceprofilesDeviceprofileIdAssignHandler,
  postApiV1OrgsOrgIdDeviceprofilesDeviceprofileIdUnassignHandler,
  getApiV1OrgsOrgIdDevicesHandler,
  getApiV1OrgsOrgIdDevicesCountHandler,
  getApiV1OrgsOrgIdDevicesEventsCountHandler,
  getApiV1OrgsOrgIdDevicesEventsSearchHandler,
  getApiV1OrgsOrgIdDevicesLastConfigCountHandler,
  getApiV1OrgsOrgIdDevicesLastConfigSearchHandler,
  getApiV1OrgsOrgIdDevicesRadioMacsHandler,
  getApiV1OrgsOrgIdDevicesSearchHandler,
  getApiV1OrgsOrgIdDevicesUpgradeHandler,
  postApiV1OrgsOrgIdDevicesUpgradeHandler,
  getApiV1OrgsOrgIdDevicesUpgradeUpgradeIdHandler,
  getApiV1OrgsOrgIdEvpnTopologiesHandler,
  postApiV1OrgsOrgIdEvpnTopologiesHandler,
  getApiV1OrgsOrgIdEvpnTopologiesEvpnTopologyIdHandler,
  putApiV1OrgsOrgIdEvpnTopologiesEvpnTopologyIdHandler,
  deleteApiV1OrgsOrgIdEvpnTopologiesEvpnTopologyIdHandler,
  getApiV1OrgsOrgIdGatewaytemplatesHandler,
  postApiV1OrgsOrgIdGatewaytemplatesHandler,
  getApiV1OrgsOrgIdGatewaytemplatesGatewaytemplateIdHandler,
  putApiV1OrgsOrgIdGatewaytemplatesGatewaytemplateIdHandler,
  deleteApiV1OrgsOrgIdGatewaytemplatesGatewaytemplateIdHandler,
  getApiV1OrgsOrgIdGuestsHandler,
  getApiV1OrgsOrgIdGuestsCountHandler,
  getApiV1OrgsOrgIdGuestsSearchHandler,
  getApiV1OrgsOrgIdGuestsGuestMacHandler,
  putApiV1OrgsOrgIdGuestsGuestMacHandler,
  deleteApiV1OrgsOrgIdGuestsGuestMacHandler,
  getApiV1OrgsOrgIdInsightsSitesSleHandler,
  getApiV1OrgsOrgIdInsightsMetricHandler,
  getApiV1OrgsOrgIdInventoryHandler,
  putApiV1OrgsOrgIdInventoryHandler,
  postApiV1OrgsOrgIdInventoryHandler,
  postApiV1OrgsOrgIdInventoryReevaluateAutoAssignmentHandler,
  postApiV1OrgsOrgIdInventoryReplaceHandler,
  postApiV1OrgsOrgIdInvitesHandler,
  putApiV1OrgsOrgIdInvitesInviteIdHandler,
  deleteApiV1OrgsOrgIdInvitesInviteIdHandler,
  getApiV1OrgsOrgIdJsiDevicesHandler,
  getApiV1OrgsOrgIdJsiDevicesOutboundSshCmdHandler,
  postApiV1OrgsOrgIdJsiDevicesDeviceMacShellHandler,
  postApiV1OrgsOrgIdJsiDevicesDeviceMacUpgradeHandler,
  getApiV1OrgsOrgIdJsiInventoryHandler,
  getApiV1OrgsOrgIdJunosRegisterCmdHandler,
  getApiV1OrgsOrgIdLicensesHandler,
  putApiV1OrgsOrgIdLicensesHandler,
  getApiV1OrgsOrgIdLicensesUsagesHandler,
  getApiV1OrgsOrgIdLogsHandler,
  getApiV1OrgsOrgIdLogsCountHandler,
  postApiV1OrgsOrgIdMapsImportHandler,
  getApiV1OrgsOrgIdMxclustersHandler,
  postApiV1OrgsOrgIdMxclustersHandler,
  getApiV1OrgsOrgIdMxclustersMxclusterIdHandler,
  putApiV1OrgsOrgIdMxclustersMxclusterIdHandler,
  deleteApiV1OrgsOrgIdMxclustersMxclusterIdHandler,
  getApiV1OrgsOrgIdMxedgesHandler,
  postApiV1OrgsOrgIdMxedgesHandler,
  postApiV1OrgsOrgIdMxedgesAssignHandler,
  postApiV1OrgsOrgIdMxedgesClaimHandler,
  postApiV1OrgsOrgIdMxedgesUnassignHandler,
  getApiV1OrgsOrgIdMxedgesUpgradeHandler,
  postApiV1OrgsOrgIdMxedgesUpgradeHandler,
  getApiV1OrgsOrgIdMxedgesUpgradeUpgradeIdHandler,
  getApiV1OrgsOrgIdMxedgesVersionHandler,
  getApiV1OrgsOrgIdMxedgesMxedgeIdHandler,
  putApiV1OrgsOrgIdMxedgesMxedgeIdHandler,
  deleteApiV1OrgsOrgIdMxedgesMxedgeIdHandler,
  postApiV1OrgsOrgIdMxedgesMxedgeIdRestartHandler,
  postApiV1OrgsOrgIdMxedgesMxedgeIdServicesTuntermBouncePortHandler,
  postApiV1OrgsOrgIdMxedgesMxedgeIdServicesNameActionHandler,
  postApiV1OrgsOrgIdMxedgesMxedgeIdSupportHandler,
  postApiV1OrgsOrgIdMxedgesMxedgeIdUnregisterHandler,
  postApiV1OrgsOrgIdMxedgesMxedgeIdUpgradeHandler,
  getApiV1OrgsOrgIdMxtunnelsHandler,
  postApiV1OrgsOrgIdMxtunnelsHandler,
  getApiV1OrgsOrgIdMxtunnelsMxtunnelIdHandler,
  putApiV1OrgsOrgIdMxtunnelsMxtunnelIdHandler,
  deleteApiV1OrgsOrgIdMxtunnelsMxtunnelIdHandler,
  getApiV1OrgsOrgIdNacrulesHandler,
  postApiV1OrgsOrgIdNacrulesHandler,
  getApiV1OrgsOrgIdNacrulesNacruleIdHandler,
  putApiV1OrgsOrgIdNacrulesNacruleIdHandler,
  deleteApiV1OrgsOrgIdNacrulesNacruleIdHandler,
  getApiV1OrgsOrgIdNactagsHandler,
  postApiV1OrgsOrgIdNactagsHandler,
  getApiV1OrgsOrgIdNactagsNactagIdHandler,
  putApiV1OrgsOrgIdNactagsNactagIdHandler,
  deleteApiV1OrgsOrgIdNactagsNactagIdHandler,
  getApiV1OrgsOrgIdNetworksHandler,
  postApiV1OrgsOrgIdNetworksHandler,
  getApiV1OrgsOrgIdNetworksNetworkIdHandler,
  putApiV1OrgsOrgIdNetworksNetworkIdHandler,
  deleteApiV1OrgsOrgIdNetworksNetworkIdHandler,
  getApiV1OrgsOrgIdNetworktemplatesHandler,
  postApiV1OrgsOrgIdNetworktemplatesHandler,
  getApiV1OrgsOrgIdNetworktemplatesNetworktemplateIdHandler,
  putApiV1OrgsOrgIdNetworktemplatesNetworktemplateIdHandler,
  deleteApiV1OrgsOrgIdNetworktemplatesNetworktemplateIdHandler,
  getApiV1OrgsOrgIdOcdevicesOutboundSshCmdHandler,
  getApiV1OrgsOrgIdOtherdevicesHandler,
  putApiV1OrgsOrgIdOtherdevicesHandler,
  getApiV1OrgsOrgIdOtherdevicesDeviceMacHandler,
  putApiV1OrgsOrgIdOtherdevicesDeviceMacHandler,
  deleteApiV1OrgsOrgIdOtherdevicesDeviceMacHandler,
  getApiV1OrgsOrgIdPmaDashboardsHandler,
  getApiV1OrgsOrgIdPskportalsHandler,
  postApiV1OrgsOrgIdPskportalsHandler,
  getApiV1OrgsOrgIdPskportalsPskportalIdHandler,
  putApiV1OrgsOrgIdPskportalsPskportalIdHandler,
  deleteApiV1OrgsOrgIdPskportalsPskportalIdHandler,
  getApiV1OrgsOrgIdPsksHandler,
  putApiV1OrgsOrgIdPsksHandler,
  postApiV1OrgsOrgIdPsksHandler,
  postApiV1OrgsOrgIdPsksImportHandler,
  getApiV1OrgsOrgIdPsksPskIdHandler,
  putApiV1OrgsOrgIdPsksPskIdHandler,
  deleteApiV1OrgsOrgIdPsksPskIdHandler,
  postApiV1OrgsOrgIdPsksPskIdDeleteOldPassphraseHandler,
  getApiV1OrgsOrgIdRftemplatesHandler,
  postApiV1OrgsOrgIdRftemplatesHandler,
  getApiV1OrgsOrgIdRftemplatesRftemplateIdHandler,
  putApiV1OrgsOrgIdRftemplatesRftemplateIdHandler,
  deleteApiV1OrgsOrgIdRftemplatesRftemplateIdHandler,
  putApiV1OrgsOrgIdSdkclientsSdkclientIdHandler,
  getApiV1OrgsOrgIdSdkinvitesHandler,
  postApiV1OrgsOrgIdSdkinvitesHandler,
  getApiV1OrgsOrgIdSdkinvitesSdkinviteIdHandler,
  putApiV1OrgsOrgIdSdkinvitesSdkinviteIdHandler,
  deleteApiV1OrgsOrgIdSdkinvitesSdkinviteIdHandler,
  postApiV1OrgsOrgIdSdkinvitesSdkinviteIdEmailHandler,
  getApiV1OrgsOrgIdSdkinvitesSdkinviteIdQrcodeHandler,
  postApiV1OrgsOrgIdSdkinvitesSdkinviteIdSmsHandler,
  getApiV1OrgsOrgIdSdktemplatesHandler,
  postApiV1OrgsOrgIdSdktemplatesHandler,
  getApiV1OrgsOrgIdSdktemplatesSdktemplateIdHandler,
  putApiV1OrgsOrgIdSdktemplatesSdktemplateIdHandler,
  deleteApiV1OrgsOrgIdSdktemplatesSdktemplateIdHandler,
  getApiV1OrgsOrgIdSecpoliciesHandler,
  postApiV1OrgsOrgIdSecpoliciesHandler,
  getApiV1OrgsOrgIdSecpoliciesSecpolicyIdHandler,
  putApiV1OrgsOrgIdSecpoliciesSecpolicyIdHandler,
  deleteApiV1OrgsOrgIdSecpoliciesSecpolicyIdHandler,
  getApiV1OrgsOrgIdServicepoliciesHandler,
  postApiV1OrgsOrgIdServicepoliciesHandler,
  getApiV1OrgsOrgIdServicepoliciesServicepolicyIdHandler,
  putApiV1OrgsOrgIdServicepoliciesServicepolicyIdHandler,
  deleteApiV1OrgsOrgIdServicepoliciesServicepolicyIdHandler,
  getApiV1OrgsOrgIdServicesHandler,
  postApiV1OrgsOrgIdServicesHandler,
  getApiV1OrgsOrgIdServicesServiceIdHandler,
  putApiV1OrgsOrgIdServicesServiceIdHandler,
  deleteApiV1OrgsOrgIdServicesServiceIdHandler,
  getApiV1OrgsOrgIdSettingHandler,
  putApiV1OrgsOrgIdSettingHandler,
  postApiV1OrgsOrgIdSettingBlacklistHandler,
  deleteApiV1OrgsOrgIdSettingBlacklistHandler,
  postApiV1OrgsOrgIdSettingCradlepointSetupHandler,
  postApiV1OrgsOrgIdSettingCradlepointSyncHandler,
  postApiV1OrgsOrgIdSettingJuniperLinkAccountsHandler,
  deleteApiV1OrgsOrgIdSettingJuniperLinkedAccountHandler,
  postApiV1OrgsOrgIdSettingPcapBucketSetupHandler,
  postApiV1OrgsOrgIdSettingPcapBucketVerifyHandler,
  postApiV1OrgsOrgIdSettingZscalerSetupHandler,
  getApiV1OrgsOrgIdSettingAppNameLinkHandler,
  deleteApiV1OrgsOrgIdSettingAppNameLinkHandler,
  getApiV1OrgsOrgIdSettingAppNameLinkAccountsHandler,
  deleteApiV1OrgsOrgIdSettingAppNameLinkAccountsHandler,
  getApiV1OrgsOrgIdSitegroupsHandler,
  postApiV1OrgsOrgIdSitegroupsHandler,
  getApiV1OrgsOrgIdSitegroupsSitegroupIdHandler,
  putApiV1OrgsOrgIdSitegroupsSitegroupIdHandler,
  deleteApiV1OrgsOrgIdSitegroupsSitegroupIdHandler,
  getApiV1OrgsOrgIdSitesHandler,
  postApiV1OrgsOrgIdSitesHandler,
  getApiV1OrgsOrgIdSitesCountHandler,
  getApiV1OrgsOrgIdSitesSearchHandler,
  postApiV1OrgsOrgIdSitesSiteNameMapsImportHandler,
  getApiV1OrgsOrgIdSitetemplatesHandler,
  postApiV1OrgsOrgIdSitetemplatesHandler,
  getApiV1OrgsOrgIdSitetemplatesSitetemplateIdHandler,
  putApiV1OrgsOrgIdSitetemplatesSitetemplateIdHandler,
  deleteApiV1OrgsOrgIdSitetemplatesSitetemplateIdHandler,
  getApiV1OrgsOrgIdSsorolesHandler,
  postApiV1OrgsOrgIdSsorolesHandler,
  getApiV1OrgsOrgIdSsorolesSsoroleIdHandler,
  putApiV1OrgsOrgIdSsorolesSsoroleIdHandler,
  deleteApiV1OrgsOrgIdSsorolesSsoroleIdHandler,
  getApiV1OrgsOrgIdSsosHandler,
  postApiV1OrgsOrgIdSsosHandler,
  getApiV1OrgsOrgIdSsosSsoIdHandler,
  putApiV1OrgsOrgIdSsosSsoIdHandler,
  deleteApiV1OrgsOrgIdSsosSsoIdHandler,
  getApiV1OrgsOrgIdSsosSsoIdFailuresHandler,
  getApiV1OrgsOrgIdSsosSsoIdMetadataHandler,
  getApiV1OrgsOrgIdSsosSsoIdMetadataXmlHandler,
  getApiV1OrgsOrgIdSsrUpgradeHandler,
  postApiV1OrgsOrgIdSsrUpgradeHandler,
  postApiV1OrgsOrgIdSsrUpgradeUpgradeIdCancelHandler,
  getApiV1OrgsOrgIdSsrVersionsHandler,
  getApiV1OrgsOrgIdStatsHandler,
  getApiV1OrgsOrgIdStatsAssetsHandler,
  getApiV1OrgsOrgIdStatsAssetsCountHandler,
  getApiV1OrgsOrgIdStatsAssetsSearchHandler,
  getApiV1OrgsOrgIdStatsBgpPeersCountHandler,
  getApiV1OrgsOrgIdStatsBgpPeersSearchHandler,
  getApiV1OrgsOrgIdStatsDevicesHandler,
  getApiV1OrgsOrgIdStatsMxedgesHandler,
  getApiV1OrgsOrgIdStatsMxedgesMxedgeIdHandler,
  getApiV1OrgsOrgIdStatsOtherdevicesDeviceMacHandler,
  getApiV1OrgsOrgIdStatsPortsSearchHandler,
  getApiV1OrgsOrgIdStatsSwitchPortsCountHandler,
  getApiV1OrgsOrgIdStatsTunnelsCountHandler,
  getApiV1OrgsOrgIdStatsTunnelsSearchHandler,
  getApiV1OrgsOrgIdStatsVpnPeersCountHandler,
  getApiV1OrgsOrgIdStatsVpnPeersSearchHandler,
  postApiV1OrgsOrgIdSubscriptionsHandler,
  deleteApiV1OrgsOrgIdSubscriptionsHandler,
  getApiV1OrgsOrgIdTemplatesHandler,
  postApiV1OrgsOrgIdTemplatesHandler,
  getApiV1OrgsOrgIdTemplatesTemplateIdHandler,
  putApiV1OrgsOrgIdTemplatesTemplateIdHandler,
  deleteApiV1OrgsOrgIdTemplatesTemplateIdHandler,
  postApiV1OrgsOrgIdTemplatesTemplateIdCloneHandler,
  getApiV1OrgsOrgIdTicketsHandler,
  postApiV1OrgsOrgIdTicketsHandler,
  getApiV1OrgsOrgIdTicketsCountHandler,
  getApiV1OrgsOrgIdTicketsTicketIdHandler,
  putApiV1OrgsOrgIdTicketsTicketIdHandler,
  postApiV1OrgsOrgIdTicketsTicketIdCommentsHandler,
  getApiV1OrgsOrgIdTroubleshootHandler,
  getApiV1OrgsOrgIdVpnsHandler,
  postApiV1OrgsOrgIdVpnsHandler,
  getApiV1OrgsOrgIdVpnsVpnIdHandler,
  putApiV1OrgsOrgIdVpnsVpnIdHandler,
  deleteApiV1OrgsOrgIdVpnsVpnIdHandler,
  getApiV1OrgsOrgIdWebhooksHandler,
  postApiV1OrgsOrgIdWebhooksHandler,
  getApiV1OrgsOrgIdWebhooksWebhookIdHandler,
  putApiV1OrgsOrgIdWebhooksWebhookIdHandler,
  deleteApiV1OrgsOrgIdWebhooksWebhookIdHandler,
  getApiV1OrgsOrgIdWiredClientsCountHandler,
  getApiV1OrgsOrgIdWiredClientsSearchHandler,
  getApiV1OrgsOrgIdWlansHandler,
  postApiV1OrgsOrgIdWlansHandler,
  getApiV1OrgsOrgIdWlansDerivedHandler,
  getApiV1OrgsOrgIdWlansWlanIdHandler,
  putApiV1OrgsOrgIdWlansWlanIdHandler,
  deleteApiV1OrgsOrgIdWlansWlanIdHandler,
  postApiV1OrgsOrgIdWlansWlanIdPortalImageHandler,
  deleteApiV1OrgsOrgIdWlansWlanIdPortalImageHandler,
  putApiV1OrgsOrgIdWlansWlanIdPortalTemplateHandler,
  getApiV1OrgsOrgIdWxrulesHandler,
  postApiV1OrgsOrgIdWxrulesHandler,
  getApiV1OrgsOrgIdWxrulesDerivedHandler,
  getApiV1OrgsOrgIdWxrulesWxrulesIdHandler,
  putApiV1OrgsOrgIdWxrulesWxrulesIdHandler,
  deleteApiV1OrgsOrgIdWxrulesWxrulesIdHandler,
  getApiV1OrgsOrgIdWxtagsHandler,
  postApiV1OrgsOrgIdWxtagsHandler,
  getApiV1OrgsOrgIdWxtagsAppsHandler,
  getApiV1OrgsOrgIdWxtagsWxtagIdHandler,
  putApiV1OrgsOrgIdWxtagsWxtagIdHandler,
  deleteApiV1OrgsOrgIdWxtagsWxtagIdHandler,
  getApiV1OrgsOrgIdWxtagsWxtagIdClientsHandler,
  getApiV1OrgsOrgIdWxtunnelsHandler,
  postApiV1OrgsOrgIdWxtunnelsHandler,
  getApiV1OrgsOrgIdWxtunnelsWxtunnelIdHandler,
  putApiV1OrgsOrgIdWxtunnelsWxtunnelIdHandler,
  deleteApiV1OrgsOrgIdWxtunnelsWxtunnelIdHandler,
  postApiV1RecoverHandler,
  postApiV1RecoverVerifyTokenHandler,
  postApiV1RegisterHandler,
  postApiV1RegisterVerifyTokenHandler,
  getApiV1SelfHandler,
  putApiV1SelfHandler,
  deleteApiV1SelfHandler,
  getApiV1SelfApitokensHandler,
  postApiV1SelfApitokensHandler,
  deleteApiV1SelfApitokensApitokenIdHandler,
  getApiV1SelfLogsHandler,
  getApiV1SelfOauthProviderHandler,
  postApiV1SelfOauthProviderHandler,
  getApiV1SelfSubscriptionsHandler,
  getApiV1SelfTwoFactorTokenHandler,
  postApiV1SelfTwoFactorVerifyHandler,
  postApiV1SelfUpdateHandler,
  getApiV1SelfUpdateVerifyTokenHandler,
  getApiV1SitesSiteIdHandler,
  putApiV1SitesSiteIdHandler,
  deleteApiV1SitesSiteIdHandler,
  postApiV1SitesSiteIdAlarmsAckHandler,
  postApiV1SitesSiteIdAlarmsAckAllHandler,
  getApiV1SitesSiteIdAlarmsCountHandler,
  getApiV1SitesSiteIdAlarmsSearchHandler,
  postApiV1SitesSiteIdAlarmsUnackHandler,
  postApiV1SitesSiteIdAlarmsUnackAllHandler,
  postApiV1SitesSiteIdAlarmsAlarmIdAckHandler,
  postApiV1SitesSiteIdAlarmsAlarmIdUnackHandler,
  getApiV1SitesSiteIdAnomalyClientClientMacMetricHandler,
  getApiV1SitesSiteIdAnomalyDeviceDeviceMacMetricHandler,
  getApiV1SitesSiteIdAnomalyMetricHandler,
  getApiV1SitesSiteIdAppsHandler,
  getApiV1SitesSiteIdAssetfiltersHandler,
  postApiV1SitesSiteIdAssetfiltersHandler,
  getApiV1SitesSiteIdAssetfiltersAssetfilterIdHandler,
  putApiV1SitesSiteIdAssetfiltersAssetfilterIdHandler,
  deleteApiV1SitesSiteIdAssetfiltersAssetfilterIdHandler,
  getApiV1SitesSiteIdAssetsHandler,
  postApiV1SitesSiteIdAssetsHandler,
  postApiV1SitesSiteIdAssetsImportHandler,
  getApiV1SitesSiteIdAssetsAssetIdHandler,
  putApiV1SitesSiteIdAssetsAssetIdHandler,
  deleteApiV1SitesSiteIdAssetsAssetIdHandler,
  getApiV1SitesSiteIdBeaconsHandler,
  postApiV1SitesSiteIdBeaconsHandler,
  getApiV1SitesSiteIdBeaconsBeaconIdHandler,
  putApiV1SitesSiteIdBeaconsBeaconIdHandler,
  deleteApiV1SitesSiteIdBeaconsBeaconIdHandler,
  getApiV1SitesSiteIdCallEventsCountHandler,
  getApiV1SitesSiteIdCallEventsSearchHandler,
  getApiV1SitesSiteIdClientsCountHandler,
  postApiV1SitesSiteIdClientsDisconnectHandler,
  getApiV1SitesSiteIdClientsEventsCountHandler,
  getApiV1SitesSiteIdClientsEventsSearchHandler,
  getApiV1SitesSiteIdClientsSearchHandler,
  getApiV1SitesSiteIdClientsSessionsCountHandler,
  getApiV1SitesSiteIdClientsSessionsSearchHandler,
  postApiV1SitesSiteIdClientsUnauthorizeHandler,
  postApiV1SitesSiteIdClientsClientMacDisconnectHandler,
  getApiV1SitesSiteIdClientsClientMacEventsHandler,
  postApiV1SitesSiteIdClientsClientMacUnauthorizeHandler,
  getApiV1SitesSiteIdDevicesHandler,
  postApiV1SitesSiteIdDevicesHandler,
  getApiV1SitesSiteIdDevicesApChannelsHandler,
  getApiV1SitesSiteIdDevicesConfigHistoryCountHandler,
  getApiV1SitesSiteIdDevicesConfigHistorySearchHandler,
  getApiV1SitesSiteIdDevicesCountHandler,
  getApiV1SitesSiteIdDevicesEventsCountHandler,
  getApiV1SitesSiteIdDevicesEventsSearchHandler,
  getApiV1SitesSiteIdDevicesExportHandler,
  postApiV1SitesSiteIdDevicesImportHandler,
  getApiV1SitesSiteIdDevicesLastConfigCountHandler,
  getApiV1SitesSiteIdDevicesLastConfigSearchHandler,
  postApiV1SitesSiteIdDevicesReprovisionHandler,
  postApiV1SitesSiteIdDevicesResetRadioConfigHandler,
  postApiV1SitesSiteIdDevicesRestartHandler,
  getApiV1SitesSiteIdDevicesSearchHandler,
  getApiV1SitesSiteIdDevicesUpgradeHandler,
  postApiV1SitesSiteIdDevicesUpgradeHandler,
  getApiV1SitesSiteIdDevicesUpgradeUpgradeIdHandler,
  postApiV1SitesSiteIdDevicesUpgradeUpgradeIdCancelHandler,
  getApiV1SitesSiteIdDevicesVersionsHandler,
  postApiV1SitesSiteIdDevicesZeriozeHandler,
  getApiV1SitesSiteIdDevicesDeviceIdHandler,
  putApiV1SitesSiteIdDevicesDeviceIdHandler,
  deleteApiV1SitesSiteIdDevicesDeviceIdHandler,
  postApiV1SitesSiteIdDevicesDeviceIdArpHandler,
  postApiV1SitesSiteIdDevicesDeviceIdBouncePortHandler,
  postApiV1SitesSiteIdDevicesDeviceIdCableTestHandler,
  postApiV1SitesSiteIdDevicesDeviceIdCheckRadiusServerHandler,
  postApiV1SitesSiteIdDevicesDeviceIdClearArpHandler,
  postApiV1SitesSiteIdDevicesDeviceIdClearBgpHandler,
  postApiV1SitesSiteIdDevicesDeviceIdClearBpduErrorHandler,
  postApiV1SitesSiteIdDevicesDeviceIdClearMacsHandler,
  getApiV1SitesSiteIdDevicesDeviceIdConfigCmdHandler,
  putApiV1SitesSiteIdDevicesDeviceIdHaHandler,
  postApiV1SitesSiteIdDevicesDeviceIdHaHandler,
  deleteApiV1SitesSiteIdDevicesDeviceIdHaHandler,
  postApiV1SitesSiteIdDevicesDeviceIdImageImageNumberHandler,
  deleteApiV1SitesSiteIdDevicesDeviceIdImageImageNumberHandler,
  getApiV1SitesSiteIdDevicesDeviceIdIotHandler,
  putApiV1SitesSiteIdDevicesDeviceIdIotHandler,
  putApiV1SitesSiteIdDevicesDeviceIdLocalPortConfigHandler,
  deleteApiV1SitesSiteIdDevicesDeviceIdLocalPortConfigHandler,
  postApiV1SitesSiteIdDevicesDeviceIdLocateHandler,
  postApiV1SitesSiteIdDevicesDeviceIdPingHandler,
  postApiV1SitesSiteIdDevicesDeviceIdPollStatsHandler,
  postApiV1SitesSiteIdDevicesDeviceIdReleaseDhcpHandler,
  postApiV1SitesSiteIdDevicesDeviceIdRequestZtpPasswordHandler,
  postApiV1SitesSiteIdDevicesDeviceIdResolveDnsHandler,
  postApiV1SitesSiteIdDevicesDeviceIdRestartHandler,
  postApiV1SitesSiteIdDevicesDeviceIdServicePingHandler,
  postApiV1SitesSiteIdDevicesDeviceIdShowRouteHandler,
  postApiV1SitesSiteIdDevicesDeviceIdShowSessionHandler,
  postApiV1SitesSiteIdDevicesDeviceIdSnapshotHandler,
  postApiV1SitesSiteIdDevicesDeviceIdSupportHandler,
  postApiV1SitesSiteIdDevicesDeviceIdSyntheticTestHandler,
  postApiV1SitesSiteIdDevicesDeviceIdTracerouteHandler,
  postApiV1SitesSiteIdDevicesDeviceIdUnlocateHandler,
  postApiV1SitesSiteIdDevicesDeviceIdUpgradeHandler,
  getApiV1SitesSiteIdDevicesDeviceIdVcHandler,
  putApiV1SitesSiteIdDevicesDeviceIdVcHandler,
  postApiV1SitesSiteIdDevicesDeviceIdVcHandler,
  deleteApiV1SitesSiteIdDevicesDeviceIdVcHandler,
  postApiV1SitesSiteIdDevicesDeviceIdVcVcPortHandler,
  getApiV1SitesSiteIdEventsFastRoamHandler,
  getApiV1SitesSiteIdEventsInterferenceHandler,
  getApiV1SitesSiteIdEventsSystemCountHandler,
  getApiV1SitesSiteIdEventsSystemSearchHandler,
  getApiV1SitesSiteIdEvpnTopologiesHandler,
  postApiV1SitesSiteIdEvpnTopologiesHandler,
  getApiV1SitesSiteIdEvpnTopologiesEvpnTopologyIdHandler,
  putApiV1SitesSiteIdEvpnTopologiesEvpnTopologyIdHandler,
  deleteApiV1SitesSiteIdEvpnTopologiesEvpnTopologyIdHandler,
  getApiV1SitesSiteIdGuestsHandler,
  getApiV1SitesSiteIdGuestsCountHandler,
  getApiV1SitesSiteIdGuestsSearchHandler,
  getApiV1SitesSiteIdGuestsGuestMacHandler,
  putApiV1SitesSiteIdGuestsGuestMacHandler,
  deleteApiV1SitesSiteIdGuestsGuestMacHandler,
  getApiV1SitesSiteIdInsightsClientClientMacMetricHandler,
  getApiV1SitesSiteIdInsightsDeviceDeviceMacMetricHandler,
  getApiV1SitesSiteIdInsightsRoguesHandler,
  getApiV1SitesSiteIdInsightsRoguesClientsHandler,
  getApiV1SitesSiteIdInsightsMetricHandler,
  getApiV1SitesSiteIdLicensesUsagesHandler,
  getApiV1SitesSiteIdLocationCoverageHandler,
  getApiV1SitesSiteIdLocationMlCurrentHandler,
  getApiV1SitesSiteIdLocationMlDefaultsHandler,
  putApiV1SitesSiteIdLocationMlDeviceDeviceIdHandler,
  deleteApiV1SitesSiteIdLocationMlDeviceDeviceIdHandler,
  putApiV1SitesSiteIdLocationMlMapMapIdHandler,
  deleteApiV1SitesSiteIdLocationMlMapMapIdHandler,
  postApiV1SitesSiteIdLocationMlResetMapMapIdHandler,
  getApiV1SitesSiteIdLocationMlUpdatesHandler,
  getApiV1SitesSiteIdMapsHandler,
  postApiV1SitesSiteIdMapsHandler,
  postApiV1SitesSiteIdMapsImportHandler,
  getApiV1SitesSiteIdMapsMapIdHandler,
  putApiV1SitesSiteIdMapsMapIdHandler,
  deleteApiV1SitesSiteIdMapsMapIdHandler,
  postApiV1SitesSiteIdMapsMapIdAutoOrientHandler,
  deleteApiV1SitesSiteIdMapsMapIdAutoOrientHandler,
  getApiV1SitesSiteIdMapsMapIdAutoPlacementHandler,
  postApiV1SitesSiteIdMapsMapIdAutoPlacementHandler,
  deleteApiV1SitesSiteIdMapsMapIdAutoPlacementHandler,
  postApiV1SitesSiteIdMapsMapIdClearAutoOrientHandler,
  postApiV1SitesSiteIdMapsMapIdClearAutoplacementHandler,
  postApiV1SitesSiteIdMapsMapIdImageHandler,
  deleteApiV1SitesSiteIdMapsMapIdImageHandler,
  postApiV1SitesSiteIdMapsMapIdReplaceHandler,
  postApiV1SitesSiteIdMapsMapIdRevertAutoOrientHandler,
  postApiV1SitesSiteIdMapsMapIdRevertAutoplacementHandler,
  postApiV1SitesSiteIdMapsMapIdSetMapHandler,
  postApiV1SitesSiteIdMapsMapIdWayfindingImportHandler,
  getApiV1SitesSiteIdMxedgesHandler,
  postApiV1SitesSiteIdMxedgesHandler,
  getApiV1SitesSiteIdMxedgesMxedgeIdHandler,
  putApiV1SitesSiteIdMxedgesMxedgeIdHandler,
  deleteApiV1SitesSiteIdMxedgesMxedgeIdHandler,
  postApiV1SitesSiteIdMxedgesMxedgeIdSupportHandler,
  postApiV1SitesSiteIdMxtunnelsMxtunnelIdPreemptApsHandler,
  getApiV1SitesSiteIdOtherdevicesHandler,
  getApiV1SitesSiteIdPcapsHandler,
  getApiV1SitesSiteIdPcapsCaptureHandler,
  postApiV1SitesSiteIdPcapsCaptureHandler,
  deleteApiV1SitesSiteIdPcapsCaptureHandler,
  getApiV1SitesSiteIdPsksHandler,
  putApiV1SitesSiteIdPsksHandler,
  postApiV1SitesSiteIdPsksHandler,
  postApiV1SitesSiteIdPsksImportHandler,
  getApiV1SitesSiteIdPsksPskIdHandler,
  putApiV1SitesSiteIdPsksPskIdHandler,
  deleteApiV1SitesSiteIdPsksPskIdHandler,
  getApiV1SitesSiteIdRfdiagsHandler,
  postApiV1SitesSiteIdRfdiagsHandler,
  getApiV1SitesSiteIdRfdiagsRfdiagIdHandler,
  putApiV1SitesSiteIdRfdiagsRfdiagIdHandler,
  deleteApiV1SitesSiteIdRfdiagsRfdiagIdHandler,
  getApiV1SitesSiteIdRfdiagsRfdiagIdDownloadHandler,
  postApiV1SitesSiteIdRfdiagsRfdiagIdStopHandler,
  getApiV1SitesSiteIdRoguesEventsCountHandler,
  getApiV1SitesSiteIdRoguesEventsSearchHandler,
  getApiV1SitesSiteIdRoguesRogueBssidHandler,
  postApiV1SitesSiteIdRoguesRogueBssidDeauthClientsHandler,
  getApiV1SitesSiteIdRrmCurrentHandler,
  getApiV1SitesSiteIdRrmCurrentDevicesDeviceIdBandBandHandler,
  getApiV1SitesSiteIdRrmEventsHandler,
  postApiV1SitesSiteIdRrmOptimizeHandler,
  getApiV1SitesSiteIdRssizonesHandler,
  postApiV1SitesSiteIdRssizonesHandler,
  getApiV1SitesSiteIdRssizonesRssizoneIdHandler,
  putApiV1SitesSiteIdRssizonesRssizoneIdHandler,
  deleteApiV1SitesSiteIdRssizonesRssizoneIdHandler,
  getApiV1SitesSiteIdSettingHandler,
  putApiV1SitesSiteIdSettingHandler,
  postApiV1SitesSiteIdSettingBlacklistHandler,
  deleteApiV1SitesSiteIdSettingBlacklistHandler,
  postApiV1SitesSiteIdSettingWatchedStationHandler,
  deleteApiV1SitesSiteIdSettingWatchedStationHandler,
  postApiV1SitesSiteIdSettingWhitelistHandler,
  deleteApiV1SitesSiteIdSettingWhitelistHandler,
  getApiV1SitesSiteIdSkyatpEventsCountHandler,
  getApiV1SitesSiteIdSkyatpEventsSearchHandler,
  getApiV1SitesSiteIdSleScopeScopeIdMetricMetricClassifierClassifierSummaryHandler,
  getApiV1SitesSiteIdSleScopeScopeIdMetricMetricClassifiersHandler,
  getApiV1SitesSiteIdSleScopeScopeIdMetricMetricHistogramHandler,
  getApiV1SitesSiteIdSleScopeScopeIdMetricMetricImpactSummaryHandler,
  getApiV1SitesSiteIdSleScopeScopeIdMetricMetricImpactedApplicationsHandler,
  getApiV1SitesSiteIdSleScopeScopeIdMetricMetricImpactedApsHandler,
  getApiV1SitesSiteIdSleScopeScopeIdMetricMetricImpactedChassisHandler,
  getApiV1SitesSiteIdSleScopeScopeIdMetricMetricImpactedClientsHandler,
  getApiV1SitesSiteIdSleScopeScopeIdMetricMetricImpactedGatewaysHandler,
  getApiV1SitesSiteIdSleScopeScopeIdMetricMetricImpactedInterfacesHandler,
  getApiV1SitesSiteIdSleScopeScopeIdMetricMetricImpactedSwitchesHandler,
  getApiV1SitesSiteIdSleScopeScopeIdMetricMetricImpactedUsersHandler,
  getApiV1SitesSiteIdSleScopeScopeIdMetricMetricSummaryHandler,
  getApiV1SitesSiteIdSleScopeScopeIdMetricMetricThresholdHandler,
  putApiV1SitesSiteIdSleScopeScopeIdMetricMetricThresholdHandler,
  postApiV1SitesSiteIdSleScopeScopeIdMetricMetricThresholdHandler,
  getApiV1SitesSiteIdSleScopeScopeIdMetricsHandler,
  getApiV1SitesSiteIdSsrUpgradeUpgradeIdHandler,
  postApiV1SitesSiteIdSsrDeviceIdUpgradeHandler,
  getApiV1SitesSiteIdStatsHandler,
  getApiV1SitesSiteIdStatsAppsCountHandler,
  getApiV1SitesSiteIdStatsAssetsHandler,
  getApiV1SitesSiteIdStatsAssetsAssetIdHandler,
  getApiV1SitesSiteIdStatsAssetsCountHandler,
  getApiV1SitesSiteIdStatsAssetsSearchHandler,
  getApiV1SitesSiteIdStatsBeaconsHandler,
  getApiV1SitesSiteIdStatsBgpPeersCountHandler,
  getApiV1SitesSiteIdStatsBgpPeersSearchHandler,
  getApiV1SitesSiteIdStatsCallsCountHandler,
  getApiV1SitesSiteIdStatsCallsSearchHandler,
  getApiV1SitesSiteIdStatsClientsHandler,
  getApiV1SitesSiteIdStatsClientsClientMacHandler,
  getApiV1SitesSiteIdStatsDevicesHandler,
  getApiV1SitesSiteIdStatsDevicesDeviceIdHandler,
  getApiV1SitesSiteIdStatsDevicesDeviceIdClientsHandler,
  getApiV1SitesSiteIdStatsDiscoveredAssetsHandler,
  getApiV1SitesSiteIdStatsDiscoveredSwitchMetricsSearchHandler,
  getApiV1SitesSiteIdStatsDiscoveredSwitchesCountHandler,
  getApiV1SitesSiteIdStatsDiscoveredSwitchesMetricsHandler,
  getApiV1SitesSiteIdStatsDiscoveredSwitchesSearchHandler,
  getApiV1SitesSiteIdStatsFilteredAssetsHandler,
  getApiV1SitesSiteIdStatsGatewaysMetricsHandler,
  getApiV1SitesSiteIdStatsMapsMapIdClientsHandler,
  getApiV1SitesSiteIdStatsMapsMapIdDiscoveredAssetsHandler,
  getApiV1SitesSiteIdStatsMapsMapIdSdkclientsHandler,
  getApiV1SitesSiteIdStatsMapsMapIdUnconnectedClientsHandler,
  getApiV1SitesSiteIdStatsMxedgesHandler,
  getApiV1SitesSiteIdStatsMxedgesMxedgeIdHandler,
  getApiV1SitesSiteIdStatsPortsCountHandler,
  getApiV1SitesSiteIdStatsPortsSearchHandler,
  getApiV1SitesSiteIdStatsSdkclientsSdkclientIdHandler,
  getApiV1SitesSiteIdStatsSwitchPortsCountHandler,
  getApiV1SitesSiteIdStatsSwitchPortsSearchHandler,
  getApiV1SitesSiteIdStatsSwitchesMetricsHandler,
  getApiV1SitesSiteIdStatsWxrulesHandler,
  getApiV1SitesSiteIdStatsZonesHandler,
  getApiV1SitesSiteIdStatsZoneTypeZoneIdHandler,
  postApiV1SitesSiteIdSubscriptionsHandler,
  deleteApiV1SitesSiteIdSubscriptionsHandler,
  getApiV1SitesSiteIdSyntheticTestHandler,
  postApiV1SitesSiteIdSyntheticTestHandler,
  getApiV1SitesSiteIdUisettingsHandler,
  postApiV1SitesSiteIdUisettingsHandler,
  getApiV1SitesSiteIdUisettingsDerivedHandler,
  getApiV1SitesSiteIdUisettingsUisettingIdHandler,
  postApiV1SitesSiteIdUisettingsUisettingIdHandler,
  deleteApiV1SitesSiteIdUisettingsUisettingIdHandler,
  getApiV1SitesSiteIdVbeaconsHandler,
  postApiV1SitesSiteIdVbeaconsHandler,
  getApiV1SitesSiteIdVbeaconsVbeaconIdHandler,
  putApiV1SitesSiteIdVbeaconsVbeaconIdHandler,
  deleteApiV1SitesSiteIdVbeaconsVbeaconIdHandler,
  getApiV1SitesSiteIdWebhooksHandler,
  postApiV1SitesSiteIdWebhooksHandler,
  getApiV1SitesSiteIdWebhooksWebhookIdHandler,
  putApiV1SitesSiteIdWebhooksWebhookIdHandler,
  deleteApiV1SitesSiteIdWebhooksWebhookIdHandler,
  postApiV1SitesSiteIdWebhooksWebhookIdPingHandler,
  getApiV1SitesSiteIdWiredClientsCountHandler,
  getApiV1SitesSiteIdWiredClientsSearchHandler,
  getApiV1SitesSiteIdWlansHandler,
  postApiV1SitesSiteIdWlansHandler,
  getApiV1SitesSiteIdWlansDerivedHandler,
  getApiV1SitesSiteIdWlansWlanIdHandler,
  putApiV1SitesSiteIdWlansWlanIdHandler,
  deleteApiV1SitesSiteIdWlansWlanIdHandler,
  postApiV1SitesSiteIdWlansWlanIdPortalImageHandler,
  putApiV1SitesSiteIdWlansWlanIdPortalTemplateHandler,
  getApiV1SitesSiteIdWxrulesHandler,
  postApiV1SitesSiteIdWxrulesHandler,
  getApiV1SitesSiteIdWxrulesDerivedHandler,
  getApiV1SitesSiteIdWxrulesWxrulesIdHandler,
  putApiV1SitesSiteIdWxrulesWxrulesIdHandler,
  deleteApiV1SitesSiteIdWxrulesWxrulesIdHandler,
  getApiV1SitesSiteIdWxtagsHandler,
  postApiV1SitesSiteIdWxtagsHandler,
  getApiV1SitesSiteIdWxtagsAppsHandler,
  getApiV1SitesSiteIdWxtagsWxtagIdHandler,
  putApiV1SitesSiteIdWxtagsWxtagIdHandler,
  deleteApiV1SitesSiteIdWxtagsWxtagIdHandler,
  getApiV1SitesSiteIdWxtagsWxtagIdClientsHandler,
  getApiV1SitesSiteIdWxtunnelsHandler,
  postApiV1SitesSiteIdWxtunnelsHandler,
  getApiV1SitesSiteIdWxtunnelsWxtunnelIdHandler,
  putApiV1SitesSiteIdWxtunnelsWxtunnelIdHandler,
  deleteApiV1SitesSiteIdWxtunnelsWxtunnelIdHandler,
  getApiV1SitesSiteIdZonesHandler,
  postApiV1SitesSiteIdZonesHandler,
  getApiV1SitesSiteIdZonesZoneIdHandler,
  putApiV1SitesSiteIdZonesZoneIdHandler,
  deleteApiV1SitesSiteIdZonesZoneIdHandler,
  getApiV1SitesSiteIdZoneTypeCountHandler,
  getApiV1SitesSiteIdZoneTypeVisitsSearchHandler,
  getApiV1UtilsTestTelstraHandler,
  postApiV1UtilsTestTwilioHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v1/const/alarm_defs',
    getApiV1ConstAlarmDefsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/const/ap_channels',
    getApiV1ConstApChannelsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/const/ap_led_status',
    getApiV1ConstApLedStatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/const/applications',
    getApiV1ConstApplicationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/const/call_events',
    getApiV1ConstCallEventsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/const/client_events',
    getApiV1ConstClientEventsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/const/countries',
    getApiV1ConstCountriesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/const/default_gateway_config',
    getApiV1ConstDefaultGatewayConfigHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/const/device_events',
    getApiV1ConstDeviceEventsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/const/device_models',
    getApiV1ConstDeviceModelsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/const/insight_metrics',
    getApiV1ConstInsightMetricsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/const/languages',
    getApiV1ConstLanguagesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/const/mxedge_events',
    getApiV1ConstMxedgeEventsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/const/mxedge_models',
    getApiV1ConstMxedgeModelsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/const/system_events',
    getApiV1ConstSystemEventsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/const/traffic_types',
    getApiV1ConstTrafficTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/installer/orgs/:org_id/alarmtemplates',
    getApiV1InstallerOrgsOrgIdAlarmtemplatesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/installer/orgs/:org_id/deviceprofiles',
    getApiV1InstallerOrgsOrgIdDeviceprofilesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/installer/orgs/:org_id/devices',
    getApiV1InstallerOrgsOrgIdDevicesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/installer/orgs/:org_id/devices',
    postApiV1InstallerOrgsOrgIdDevicesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/installer/orgs/:org_id/devices/:device_mac',
    putApiV1InstallerOrgsOrgIdDevicesDeviceMacHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/installer/orgs/:org_id/devices/:device_mac',
    deleteApiV1InstallerOrgsOrgIdDevicesDeviceMacHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/installer/orgs/:org_id/devices/:device_mac/locate',
    postApiV1InstallerOrgsOrgIdDevicesDeviceMacLocateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/installer/orgs/:org_id/devices/:device_mac/unlocate',
    postApiV1InstallerOrgsOrgIdDevicesDeviceMacUnlocateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/installer/orgs/:org_id/devices/:device_mac/:image_name',
    postApiV1InstallerOrgsOrgIdDevicesDeviceMacImageNameHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/installer/orgs/:org_id/devices/:device_mac/:image_name',
    deleteApiV1InstallerOrgsOrgIdDevicesDeviceMacImageNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/installer/orgs/:org_id/rftemplates',
    getApiV1InstallerOrgsOrgIdRftemplatesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/installer/orgs/:org_id/secpolicies',
    getApiV1InstallerOrgsOrgIdSecpoliciesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/installer/orgs/:org_id/sitegroups',
    getApiV1InstallerOrgsOrgIdSitegroupsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/installer/orgs/:org_id/sites',
    getApiV1InstallerOrgsOrgIdSitesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/installer/orgs/:org_id/sites/:site_name',
    putApiV1InstallerOrgsOrgIdSitesSiteNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/installer/orgs/:org_id/sites/:site_name/maps',
    getApiV1InstallerOrgsOrgIdSitesSiteNameMapsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/installer/orgs/:org_id/sites/:site_name/maps/import',
    postApiV1InstallerOrgsOrgIdSitesSiteNameMapsImportHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/installer/orgs/:org_id/sites/:site_name/maps/:map_id',
    putApiV1InstallerOrgsOrgIdSitesSiteNameMapsMapIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/installer/orgs/:org_id/sites/:site_name/maps/:map_id',
    postApiV1InstallerOrgsOrgIdSitesSiteNameMapsMapIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/installer/orgs/:org_id/sites/:site_name/maps/:map_id',
    deleteApiV1InstallerOrgsOrgIdSitesSiteNameMapsMapIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/installer/sites/:site_name/optimize',
    getApiV1InstallerSitesSiteNameOptimizeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/invite/verify/:token',
    postApiV1InviteVerifyTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/login',
    postApiV1LoginHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/login/lookup',
    postApiV1LoginLookupHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/login/oauth/:provider',
    getApiV1LoginOauthProviderHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/login/oauth/:provider',
    postApiV1LoginOauthProviderHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/login/oauth/:provider',
    deleteApiV1LoginOauthProviderHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/login/two_factor',
    postApiV1LoginTwoFactorHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/logout',
    postApiV1LogoutHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/mobile/verify/:secret',
    postApiV1MobileVerifySecretHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/msps',
    postApiV1MspsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/msps/:msp_id',
    getApiV1MspsMspIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/msps/:msp_id',
    putApiV1MspsMspIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/msps/:msp_id',
    deleteApiV1MspsMspIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/msps/:msp_id/admins',
    getApiV1MspsMspIdAdminsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/msps/:msp_id/admins/:admin_id',
    getApiV1MspsMspIdAdminsAdminIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/msps/:msp_id/admins/:admin_id',
    putApiV1MspsMspIdAdminsAdminIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/msps/:msp_id/admins/:admin_id',
    deleteApiV1MspsMspIdAdminsAdminIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/msps/:msp_id/claim',
    postApiV1MspsMspIdClaimHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/msps/:msp_id/insights/:metric',
    getApiV1MspsMspIdInsightsMetricHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/msps/:msp_id/inventory/:device_mac',
    getApiV1MspsMspIdInventoryDeviceMacHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/msps/:msp_id/invites',
    postApiV1MspsMspIdInvitesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/msps/:msp_id/invites/:invite_id',
    putApiV1MspsMspIdInvitesInviteIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/msps/:msp_id/invites/:invite_id',
    deleteApiV1MspsMspIdInvitesInviteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/msps/:msp_id/licenses',
    getApiV1MspsMspIdLicensesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/msps/:msp_id/licenses',
    putApiV1MspsMspIdLicensesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/msps/:msp_id/logo',
    postApiV1MspsMspIdLogoHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/msps/:msp_id/logo',
    deleteApiV1MspsMspIdLogoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/msps/:msp_id/logs',
    getApiV1MspsMspIdLogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/msps/:msp_id/logs/count',
    getApiV1MspsMspIdLogsCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/msps/:msp_id/orggroups',
    getApiV1MspsMspIdOrggroupsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/msps/:msp_id/orggroups',
    postApiV1MspsMspIdOrggroupsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/msps/:msp_id/orggroups/:orggroup_id',
    getApiV1MspsMspIdOrggroupsOrggroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/msps/:msp_id/orggroups/:orggroup_id',
    putApiV1MspsMspIdOrggroupsOrggroupIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/msps/:msp_id/orggroups/:orggroup_id',
    deleteApiV1MspsMspIdOrggroupsOrggroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/msps/:msp_id/orgs',
    getApiV1MspsMspIdOrgsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/msps/:msp_id/orgs',
    putApiV1MspsMspIdOrgsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/msps/:msp_id/orgs',
    postApiV1MspsMspIdOrgsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/msps/:msp_id/orgs/search',
    getApiV1MspsMspIdOrgsSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/msps/:msp_id/orgs/:org_id',
    getApiV1MspsMspIdOrgsOrgIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/msps/:msp_id/search',
    getApiV1MspsMspIdSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/msps/:msp_id/ssoroles',
    getApiV1MspsMspIdSsorolesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/msps/:msp_id/ssoroles',
    postApiV1MspsMspIdSsorolesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/msps/:msp_id/ssoroles/:ssorole_id',
    putApiV1MspsMspIdSsorolesSsoroleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/msps/:msp_id/ssoroles/:ssorole_id',
    deleteApiV1MspsMspIdSsorolesSsoroleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/msps/:msp_id/ssos',
    getApiV1MspsMspIdSsosHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/msps/:msp_id/ssos',
    postApiV1MspsMspIdSsosHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/msps/:msp_id/ssos/:sso_id',
    putApiV1MspsMspIdSsosSsoIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/msps/:msp_id/ssos/:sso_id',
    deleteApiV1MspsMspIdSsosSsoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/msps/:msp_id/ssos/:sso_id/failures',
    getApiV1MspsMspIdSsosSsoIdFailuresHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/msps/:msp_id/ssos/:sso_id/metadata',
    getApiV1MspsMspIdSsosSsoIdMetadataHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/msps/:msp_id/ssos/:sso_id/metadata.xml',
    getApiV1MspsMspIdSsosSsoIdMetadataXmlHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/msps/:msp_id/stats/licenses',
    getApiV1MspsMspIdStatsLicensesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/msps/:msp_id/stats/orgs',
    getApiV1MspsMspIdStatsOrgsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/msps/:msp_id/tickets',
    getApiV1MspsMspIdTicketsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/msps/:msp_id/tickets/count',
    getApiV1MspsMspIdTicketsCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs',
    postApiV1OrgsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id',
    getApiV1OrgsOrgIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/orgs/:org_id',
    putApiV1OrgsOrgIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/orgs/:org_id',
    deleteApiV1OrgsOrgIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/128routers/register_cmd',
    getApiV1OrgsOrgId128routersRegisterCmdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/admins',
    getApiV1OrgsOrgIdAdminsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/orgs/:org_id/admins/:admin_id',
    putApiV1OrgsOrgIdAdminsAdminIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/orgs/:org_id/admins/:admin_id',
    deleteApiV1OrgsOrgIdAdminsAdminIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/alarms/ack',
    postApiV1OrgsOrgIdAlarmsAckHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/alarms/ack_all',
    postApiV1OrgsOrgIdAlarmsAckAllHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/alarms/count',
    getApiV1OrgsOrgIdAlarmsCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/alarms/search',
    getApiV1OrgsOrgIdAlarmsSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/alarms/unack',
    postApiV1OrgsOrgIdAlarmsUnackHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/alarms/unack_all',
    postApiV1OrgsOrgIdAlarmsUnackAllHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/alarms/:alarm_id/ack',
    postApiV1OrgsOrgIdAlarmsAlarmIdAckHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/alarmtemplates',
    getApiV1OrgsOrgIdAlarmtemplatesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/alarmtemplates',
    postApiV1OrgsOrgIdAlarmtemplatesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/alarmtemplates/suppress',
    postApiV1OrgsOrgIdAlarmtemplatesSuppressHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/alarmtemplates/:alarmtemplate_id',
    getApiV1OrgsOrgIdAlarmtemplatesAlarmtemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/orgs/:org_id/alarmtemplates/:alarmtemplate_id',
    putApiV1OrgsOrgIdAlarmtemplatesAlarmtemplateIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/orgs/:org_id/alarmtemplates/:alarmtemplate_id',
    deleteApiV1OrgsOrgIdAlarmtemplatesAlarmtemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/apitokens',
    getApiV1OrgsOrgIdApitokensHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/apitokens',
    postApiV1OrgsOrgIdApitokensHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/apitokens/:apitoken_id',
    getApiV1OrgsOrgIdApitokensApitokenIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/orgs/:org_id/apitokens/:apitoken_id',
    putApiV1OrgsOrgIdApitokensApitokenIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/orgs/:org_id/apitokens/:apitoken_id',
    deleteApiV1OrgsOrgIdApitokensApitokenIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/aptemplates',
    getApiV1OrgsOrgIdAptemplatesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/aptemplates',
    postApiV1OrgsOrgIdAptemplatesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/aptemplates/:aptemplate_id',
    getApiV1OrgsOrgIdAptemplatesAptemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/orgs/:org_id/aptemplates/:aptemplate_id',
    putApiV1OrgsOrgIdAptemplatesAptemplateIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/orgs/:org_id/aptemplates/:aptemplate_id',
    deleteApiV1OrgsOrgIdAptemplatesAptemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/assetfilters',
    getApiV1OrgsOrgIdAssetfiltersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/assetfilters',
    postApiV1OrgsOrgIdAssetfiltersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/assetfilters/:assetfilter_id',
    getApiV1OrgsOrgIdAssetfiltersAssetfilterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/orgs/:org_id/assetfilters/:assetfilter_id',
    putApiV1OrgsOrgIdAssetfiltersAssetfilterIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/orgs/:org_id/assetfilters/:assetfilter_id',
    deleteApiV1OrgsOrgIdAssetfiltersAssetfilterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/assets',
    getApiV1OrgsOrgIdAssetsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/assets',
    postApiV1OrgsOrgIdAssetsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/assets/import',
    postApiV1OrgsOrgIdAssetsImportHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/assets/:asset_id',
    getApiV1OrgsOrgIdAssetsAssetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/orgs/:org_id/assets/:asset_id',
    putApiV1OrgsOrgIdAssetsAssetIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/orgs/:org_id/assets/:asset_id',
    deleteApiV1OrgsOrgIdAssetsAssetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/call/events/count',
    getApiV1OrgsOrgIdCallEventsCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/call/events/search',
    getApiV1OrgsOrgIdCallEventsSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/cert',
    getApiV1OrgsOrgIdCertHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/cert/regenerate',
    postApiV1OrgsOrgIdCertRegenerateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/claim',
    postApiV1OrgsOrgIdClaimHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/clients/count',
    getApiV1OrgsOrgIdClientsCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/clients/events/search',
    getApiV1OrgsOrgIdClientsEventsSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/clients/search',
    getApiV1OrgsOrgIdClientsSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/clients/sessions/count',
    getApiV1OrgsOrgIdClientsSessionsCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/clients/sessions/search',
    getApiV1OrgsOrgIdClientsSessionsSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/clone',
    postApiV1OrgsOrgIdCloneHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/crl',
    getApiV1OrgsOrgIdCrlHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/crl/truncate',
    postApiV1OrgsOrgIdCrlTruncateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/deviceprofiles',
    getApiV1OrgsOrgIdDeviceprofilesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/deviceprofiles',
    postApiV1OrgsOrgIdDeviceprofilesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/deviceprofiles/:deviceprofile_id',
    getApiV1OrgsOrgIdDeviceprofilesDeviceprofileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/orgs/:org_id/deviceprofiles/:deviceprofile_id',
    putApiV1OrgsOrgIdDeviceprofilesDeviceprofileIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/orgs/:org_id/deviceprofiles/:deviceprofile_id',
    deleteApiV1OrgsOrgIdDeviceprofilesDeviceprofileIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/deviceprofiles/:deviceprofile_id/assign',
    postApiV1OrgsOrgIdDeviceprofilesDeviceprofileIdAssignHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/deviceprofiles/:deviceprofile_id/unassign',
    postApiV1OrgsOrgIdDeviceprofilesDeviceprofileIdUnassignHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/orgs/:org_id/devices',
    getApiV1OrgsOrgIdDevicesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/devices/count',
    getApiV1OrgsOrgIdDevicesCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/devices/events/count',
    getApiV1OrgsOrgIdDevicesEventsCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/devices/events/search',
    getApiV1OrgsOrgIdDevicesEventsSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/devices/last_config/count',
    getApiV1OrgsOrgIdDevicesLastConfigCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/devices/last_config/search',
    getApiV1OrgsOrgIdDevicesLastConfigSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/devices/radio_macs',
    getApiV1OrgsOrgIdDevicesRadioMacsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/devices/search',
    getApiV1OrgsOrgIdDevicesSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/devices/upgrade',
    getApiV1OrgsOrgIdDevicesUpgradeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/devices/upgrade',
    postApiV1OrgsOrgIdDevicesUpgradeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/devices/upgrade/:upgrade_id',
    getApiV1OrgsOrgIdDevicesUpgradeUpgradeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/evpn_topologies',
    getApiV1OrgsOrgIdEvpnTopologiesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/evpn_topologies',
    postApiV1OrgsOrgIdEvpnTopologiesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/evpn_topologies/:evpn_topology_id',
    getApiV1OrgsOrgIdEvpnTopologiesEvpnTopologyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/orgs/:org_id/evpn_topologies/:evpn_topology_id',
    putApiV1OrgsOrgIdEvpnTopologiesEvpnTopologyIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/orgs/:org_id/evpn_topologies/:evpn_topology_id',
    deleteApiV1OrgsOrgIdEvpnTopologiesEvpnTopologyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/gatewaytemplates',
    getApiV1OrgsOrgIdGatewaytemplatesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/gatewaytemplates',
    postApiV1OrgsOrgIdGatewaytemplatesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/gatewaytemplates/:gatewaytemplate_id',
    getApiV1OrgsOrgIdGatewaytemplatesGatewaytemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/orgs/:org_id/gatewaytemplates/:gatewaytemplate_id',
    putApiV1OrgsOrgIdGatewaytemplatesGatewaytemplateIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/orgs/:org_id/gatewaytemplates/:gatewaytemplate_id',
    deleteApiV1OrgsOrgIdGatewaytemplatesGatewaytemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/guests',
    getApiV1OrgsOrgIdGuestsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/guests/count',
    getApiV1OrgsOrgIdGuestsCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/guests/search',
    getApiV1OrgsOrgIdGuestsSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/guests/:guest_mac',
    getApiV1OrgsOrgIdGuestsGuestMacHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/orgs/:org_id/guests/:guest_mac',
    putApiV1OrgsOrgIdGuestsGuestMacHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/orgs/:org_id/guests/:guest_mac',
    deleteApiV1OrgsOrgIdGuestsGuestMacHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/insights/sites-sle',
    getApiV1OrgsOrgIdInsightsSitesSleHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/insights/:metric',
    getApiV1OrgsOrgIdInsightsMetricHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/inventory',
    getApiV1OrgsOrgIdInventoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/orgs/:org_id/inventory',
    putApiV1OrgsOrgIdInventoryHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/inventory',
    postApiV1OrgsOrgIdInventoryHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/inventory/reevaluate_auto_assignment',
    postApiV1OrgsOrgIdInventoryReevaluateAutoAssignmentHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/inventory/replace',
    postApiV1OrgsOrgIdInventoryReplaceHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/invites',
    postApiV1OrgsOrgIdInvitesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/orgs/:org_id/invites/:invite_id',
    putApiV1OrgsOrgIdInvitesInviteIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/orgs/:org_id/invites/:invite_id',
    deleteApiV1OrgsOrgIdInvitesInviteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/jsi/devices',
    getApiV1OrgsOrgIdJsiDevicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/jsi/devices/outbound_ssh_cmd',
    getApiV1OrgsOrgIdJsiDevicesOutboundSshCmdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/jsi/devices/:device_mac/shell',
    postApiV1OrgsOrgIdJsiDevicesDeviceMacShellHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/jsi/devices/:device_mac/upgrade',
    postApiV1OrgsOrgIdJsiDevicesDeviceMacUpgradeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/jsi/inventory',
    getApiV1OrgsOrgIdJsiInventoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/junos/register_cmd',
    getApiV1OrgsOrgIdJunosRegisterCmdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/licenses',
    getApiV1OrgsOrgIdLicensesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/orgs/:org_id/licenses',
    putApiV1OrgsOrgIdLicensesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/licenses/usages',
    getApiV1OrgsOrgIdLicensesUsagesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/logs',
    getApiV1OrgsOrgIdLogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/logs/count',
    getApiV1OrgsOrgIdLogsCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/maps/import',
    postApiV1OrgsOrgIdMapsImportHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/mxclusters',
    getApiV1OrgsOrgIdMxclustersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/mxclusters',
    postApiV1OrgsOrgIdMxclustersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/mxclusters/:mxcluster_id',
    getApiV1OrgsOrgIdMxclustersMxclusterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/orgs/:org_id/mxclusters/:mxcluster_id',
    putApiV1OrgsOrgIdMxclustersMxclusterIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/orgs/:org_id/mxclusters/:mxcluster_id',
    deleteApiV1OrgsOrgIdMxclustersMxclusterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/mxedges',
    getApiV1OrgsOrgIdMxedgesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges',
    postApiV1OrgsOrgIdMxedgesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/assign',
    postApiV1OrgsOrgIdMxedgesAssignHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/claim',
    postApiV1OrgsOrgIdMxedgesClaimHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/unassign',
    postApiV1OrgsOrgIdMxedgesUnassignHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/mxedges/upgrade',
    getApiV1OrgsOrgIdMxedgesUpgradeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/upgrade',
    postApiV1OrgsOrgIdMxedgesUpgradeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/mxedges/upgrade/:upgrade_id',
    getApiV1OrgsOrgIdMxedgesUpgradeUpgradeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/mxedges/version',
    getApiV1OrgsOrgIdMxedgesVersionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id',
    getApiV1OrgsOrgIdMxedgesMxedgeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id',
    putApiV1OrgsOrgIdMxedgesMxedgeIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id',
    deleteApiV1OrgsOrgIdMxedgesMxedgeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id/restart',
    postApiV1OrgsOrgIdMxedgesMxedgeIdRestartHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id/services/tunterm/bounce_port',
    postApiV1OrgsOrgIdMxedgesMxedgeIdServicesTuntermBouncePortHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id/services/:name/:action',
    postApiV1OrgsOrgIdMxedgesMxedgeIdServicesNameActionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id/support',
    postApiV1OrgsOrgIdMxedgesMxedgeIdSupportHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id/unregister',
    postApiV1OrgsOrgIdMxedgesMxedgeIdUnregisterHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/mxedges/:mxedge_id/upgrade',
    postApiV1OrgsOrgIdMxedgesMxedgeIdUpgradeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/mxtunnels',
    getApiV1OrgsOrgIdMxtunnelsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/mxtunnels',
    postApiV1OrgsOrgIdMxtunnelsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/mxtunnels/:mxtunnel_id',
    getApiV1OrgsOrgIdMxtunnelsMxtunnelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/orgs/:org_id/mxtunnels/:mxtunnel_id',
    putApiV1OrgsOrgIdMxtunnelsMxtunnelIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/orgs/:org_id/mxtunnels/:mxtunnel_id',
    deleteApiV1OrgsOrgIdMxtunnelsMxtunnelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/nacrules',
    getApiV1OrgsOrgIdNacrulesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/nacrules',
    postApiV1OrgsOrgIdNacrulesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/nacrules/:nacrule_id',
    getApiV1OrgsOrgIdNacrulesNacruleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/orgs/:org_id/nacrules/:nacrule_id',
    putApiV1OrgsOrgIdNacrulesNacruleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/orgs/:org_id/nacrules/:nacrule_id',
    deleteApiV1OrgsOrgIdNacrulesNacruleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/nactags',
    getApiV1OrgsOrgIdNactagsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/nactags',
    postApiV1OrgsOrgIdNactagsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/nactags/:nactag_id',
    getApiV1OrgsOrgIdNactagsNactagIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/orgs/:org_id/nactags/:nactag_id',
    putApiV1OrgsOrgIdNactagsNactagIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/orgs/:org_id/nactags/:nactag_id',
    deleteApiV1OrgsOrgIdNactagsNactagIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/networks',
    getApiV1OrgsOrgIdNetworksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/networks',
    postApiV1OrgsOrgIdNetworksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/networks/:network_id',
    getApiV1OrgsOrgIdNetworksNetworkIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/orgs/:org_id/networks/:network_id',
    putApiV1OrgsOrgIdNetworksNetworkIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/orgs/:org_id/networks/:network_id',
    deleteApiV1OrgsOrgIdNetworksNetworkIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/networktemplates',
    getApiV1OrgsOrgIdNetworktemplatesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/networktemplates',
    postApiV1OrgsOrgIdNetworktemplatesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/networktemplates/:networktemplate_id',
    getApiV1OrgsOrgIdNetworktemplatesNetworktemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/orgs/:org_id/networktemplates/:networktemplate_id',
    putApiV1OrgsOrgIdNetworktemplatesNetworktemplateIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/orgs/:org_id/networktemplates/:networktemplate_id',
    deleteApiV1OrgsOrgIdNetworktemplatesNetworktemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/ocdevices/outbound_ssh_cmd',
    getApiV1OrgsOrgIdOcdevicesOutboundSshCmdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/otherdevices',
    getApiV1OrgsOrgIdOtherdevicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/orgs/:org_id/otherdevices',
    putApiV1OrgsOrgIdOtherdevicesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/otherdevices/:device_mac',
    getApiV1OrgsOrgIdOtherdevicesDeviceMacHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/orgs/:org_id/otherdevices/:device_mac',
    putApiV1OrgsOrgIdOtherdevicesDeviceMacHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/orgs/:org_id/otherdevices/:device_mac',
    deleteApiV1OrgsOrgIdOtherdevicesDeviceMacHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/pma/dashboards',
    getApiV1OrgsOrgIdPmaDashboardsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/pskportals',
    getApiV1OrgsOrgIdPskportalsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/pskportals',
    postApiV1OrgsOrgIdPskportalsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/pskportals/:pskportal_id',
    getApiV1OrgsOrgIdPskportalsPskportalIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/orgs/:org_id/pskportals/:pskportal_id',
    putApiV1OrgsOrgIdPskportalsPskportalIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/orgs/:org_id/pskportals/:pskportal_id',
    deleteApiV1OrgsOrgIdPskportalsPskportalIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/psks',
    getApiV1OrgsOrgIdPsksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/orgs/:org_id/psks',
    putApiV1OrgsOrgIdPsksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/psks',
    postApiV1OrgsOrgIdPsksHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/psks/import',
    postApiV1OrgsOrgIdPsksImportHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/psks/:psk_id',
    getApiV1OrgsOrgIdPsksPskIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/orgs/:org_id/psks/:psk_id',
    putApiV1OrgsOrgIdPsksPskIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/orgs/:org_id/psks/:psk_id',
    deleteApiV1OrgsOrgIdPsksPskIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/psks/:psk_id/delete_old_passphrase',
    postApiV1OrgsOrgIdPsksPskIdDeleteOldPassphraseHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/rftemplates',
    getApiV1OrgsOrgIdRftemplatesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/rftemplates',
    postApiV1OrgsOrgIdRftemplatesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/rftemplates/:rftemplate_id',
    getApiV1OrgsOrgIdRftemplatesRftemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/orgs/:org_id/rftemplates/:rftemplate_id',
    putApiV1OrgsOrgIdRftemplatesRftemplateIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/orgs/:org_id/rftemplates/:rftemplate_id',
    deleteApiV1OrgsOrgIdRftemplatesRftemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/orgs/:org_id/sdkclients/:sdkclient_id',
    putApiV1OrgsOrgIdSdkclientsSdkclientIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/sdkinvites',
    getApiV1OrgsOrgIdSdkinvitesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/sdkinvites',
    postApiV1OrgsOrgIdSdkinvitesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/sdkinvites/:sdkinvite_id',
    getApiV1OrgsOrgIdSdkinvitesSdkinviteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/orgs/:org_id/sdkinvites/:sdkinvite_id',
    putApiV1OrgsOrgIdSdkinvitesSdkinviteIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/orgs/:org_id/sdkinvites/:sdkinvite_id',
    deleteApiV1OrgsOrgIdSdkinvitesSdkinviteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/sdkinvites/:sdkinvite_id/email',
    postApiV1OrgsOrgIdSdkinvitesSdkinviteIdEmailHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/sdkinvites/:sdkinvite_id/qrcode',
    getApiV1OrgsOrgIdSdkinvitesSdkinviteIdQrcodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/sdkinvites/:sdkinvite_id/sms',
    postApiV1OrgsOrgIdSdkinvitesSdkinviteIdSmsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/sdktemplates',
    getApiV1OrgsOrgIdSdktemplatesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/sdktemplates',
    postApiV1OrgsOrgIdSdktemplatesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/sdktemplates/:sdktemplate_id',
    getApiV1OrgsOrgIdSdktemplatesSdktemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/orgs/:org_id/sdktemplates/:sdktemplate_id',
    putApiV1OrgsOrgIdSdktemplatesSdktemplateIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/orgs/:org_id/sdktemplates/:sdktemplate_id',
    deleteApiV1OrgsOrgIdSdktemplatesSdktemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/secpolicies',
    getApiV1OrgsOrgIdSecpoliciesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/secpolicies',
    postApiV1OrgsOrgIdSecpoliciesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/secpolicies/:secpolicy_id',
    getApiV1OrgsOrgIdSecpoliciesSecpolicyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/orgs/:org_id/secpolicies/:secpolicy_id',
    putApiV1OrgsOrgIdSecpoliciesSecpolicyIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/orgs/:org_id/secpolicies/:secpolicy_id',
    deleteApiV1OrgsOrgIdSecpoliciesSecpolicyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/servicepolicies',
    getApiV1OrgsOrgIdServicepoliciesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/servicepolicies',
    postApiV1OrgsOrgIdServicepoliciesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/servicepolicies/:servicepolicy_id',
    getApiV1OrgsOrgIdServicepoliciesServicepolicyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/orgs/:org_id/servicepolicies/:servicepolicy_id',
    putApiV1OrgsOrgIdServicepoliciesServicepolicyIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/orgs/:org_id/servicepolicies/:servicepolicy_id',
    deleteApiV1OrgsOrgIdServicepoliciesServicepolicyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/services',
    getApiV1OrgsOrgIdServicesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/services',
    postApiV1OrgsOrgIdServicesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/services/:service_id',
    getApiV1OrgsOrgIdServicesServiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/orgs/:org_id/services/:service_id',
    putApiV1OrgsOrgIdServicesServiceIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/orgs/:org_id/services/:service_id',
    deleteApiV1OrgsOrgIdServicesServiceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/setting',
    getApiV1OrgsOrgIdSettingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/orgs/:org_id/setting',
    putApiV1OrgsOrgIdSettingHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/setting/blacklist',
    postApiV1OrgsOrgIdSettingBlacklistHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/orgs/:org_id/setting/blacklist',
    deleteApiV1OrgsOrgIdSettingBlacklistHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/setting/cradlepoint/setup',
    postApiV1OrgsOrgIdSettingCradlepointSetupHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/setting/cradlepoint/sync',
    postApiV1OrgsOrgIdSettingCradlepointSyncHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/setting/juniper/link_accounts',
    postApiV1OrgsOrgIdSettingJuniperLinkAccountsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/orgs/:org_id/setting/juniper/linked_account',
    deleteApiV1OrgsOrgIdSettingJuniperLinkedAccountHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/setting/pcap_bucket/setup',
    postApiV1OrgsOrgIdSettingPcapBucketSetupHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/setting/pcap_bucket/verify',
    postApiV1OrgsOrgIdSettingPcapBucketVerifyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/setting/zscaler/setup',
    postApiV1OrgsOrgIdSettingZscalerSetupHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/setting/:app_name/link',
    getApiV1OrgsOrgIdSettingAppNameLinkHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/orgs/:org_id/setting/:app_name/link',
    deleteApiV1OrgsOrgIdSettingAppNameLinkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/setting/:app_name/link_accounts',
    getApiV1OrgsOrgIdSettingAppNameLinkAccountsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/orgs/:org_id/setting/:app_name/link_accounts',
    deleteApiV1OrgsOrgIdSettingAppNameLinkAccountsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/sitegroups',
    getApiV1OrgsOrgIdSitegroupsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/sitegroups',
    postApiV1OrgsOrgIdSitegroupsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/sitegroups/:sitegroup_id',
    getApiV1OrgsOrgIdSitegroupsSitegroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/orgs/:org_id/sitegroups/:sitegroup_id',
    putApiV1OrgsOrgIdSitegroupsSitegroupIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/orgs/:org_id/sitegroups/:sitegroup_id',
    deleteApiV1OrgsOrgIdSitegroupsSitegroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/sites',
    getApiV1OrgsOrgIdSitesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/sites',
    postApiV1OrgsOrgIdSitesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/sites/count',
    getApiV1OrgsOrgIdSitesCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/sites/search',
    getApiV1OrgsOrgIdSitesSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/sites/:site_name/maps/import',
    postApiV1OrgsOrgIdSitesSiteNameMapsImportHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/sitetemplates',
    getApiV1OrgsOrgIdSitetemplatesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/sitetemplates',
    postApiV1OrgsOrgIdSitetemplatesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/sitetemplates/:sitetemplate_id',
    getApiV1OrgsOrgIdSitetemplatesSitetemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/orgs/:org_id/sitetemplates/:sitetemplate_id',
    putApiV1OrgsOrgIdSitetemplatesSitetemplateIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/orgs/:org_id/sitetemplates/:sitetemplate_id',
    deleteApiV1OrgsOrgIdSitetemplatesSitetemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/ssoroles',
    getApiV1OrgsOrgIdSsorolesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/ssoroles',
    postApiV1OrgsOrgIdSsorolesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/ssoroles/:ssorole_id',
    getApiV1OrgsOrgIdSsorolesSsoroleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/orgs/:org_id/ssoroles/:ssorole_id',
    putApiV1OrgsOrgIdSsorolesSsoroleIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/orgs/:org_id/ssoroles/:ssorole_id',
    deleteApiV1OrgsOrgIdSsorolesSsoroleIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/ssos',
    getApiV1OrgsOrgIdSsosHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/ssos',
    postApiV1OrgsOrgIdSsosHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/ssos/:sso_id',
    getApiV1OrgsOrgIdSsosSsoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/orgs/:org_id/ssos/:sso_id',
    putApiV1OrgsOrgIdSsosSsoIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/orgs/:org_id/ssos/:sso_id',
    deleteApiV1OrgsOrgIdSsosSsoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/ssos/:sso_id/failures',
    getApiV1OrgsOrgIdSsosSsoIdFailuresHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/ssos/:sso_id/metadata',
    getApiV1OrgsOrgIdSsosSsoIdMetadataHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/ssos/:sso_id/metadata.xml',
    getApiV1OrgsOrgIdSsosSsoIdMetadataXmlHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/ssr/upgrade',
    getApiV1OrgsOrgIdSsrUpgradeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/ssr/upgrade',
    postApiV1OrgsOrgIdSsrUpgradeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/ssr/upgrade/:upgrade_id/cancel',
    postApiV1OrgsOrgIdSsrUpgradeUpgradeIdCancelHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/ssr/versions',
    getApiV1OrgsOrgIdSsrVersionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/stats',
    getApiV1OrgsOrgIdStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/stats/assets',
    getApiV1OrgsOrgIdStatsAssetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/stats/assets/count',
    getApiV1OrgsOrgIdStatsAssetsCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/stats/assets/search',
    getApiV1OrgsOrgIdStatsAssetsSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/stats/bgp_peers/count',
    getApiV1OrgsOrgIdStatsBgpPeersCountHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/stats/bgp_peers/search',
    getApiV1OrgsOrgIdStatsBgpPeersSearchHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/stats/devices',
    getApiV1OrgsOrgIdStatsDevicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/stats/mxedges',
    getApiV1OrgsOrgIdStatsMxedgesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/stats/mxedges/:mxedge_id',
    getApiV1OrgsOrgIdStatsMxedgesMxedgeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/stats/otherdevices/:device_mac',
    getApiV1OrgsOrgIdStatsOtherdevicesDeviceMacHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/stats/ports/search',
    getApiV1OrgsOrgIdStatsPortsSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/stats/switch_ports/count',
    getApiV1OrgsOrgIdStatsSwitchPortsCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/stats/tunnels/count',
    getApiV1OrgsOrgIdStatsTunnelsCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/stats/tunnels/search',
    getApiV1OrgsOrgIdStatsTunnelsSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/stats/vpn_peers/count',
    getApiV1OrgsOrgIdStatsVpnPeersCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/stats/vpn_peers/search',
    getApiV1OrgsOrgIdStatsVpnPeersSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/subscriptions',
    postApiV1OrgsOrgIdSubscriptionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/orgs/:org_id/subscriptions',
    deleteApiV1OrgsOrgIdSubscriptionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/templates',
    getApiV1OrgsOrgIdTemplatesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/templates',
    postApiV1OrgsOrgIdTemplatesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/templates/:template_id',
    getApiV1OrgsOrgIdTemplatesTemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/orgs/:org_id/templates/:template_id',
    putApiV1OrgsOrgIdTemplatesTemplateIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/orgs/:org_id/templates/:template_id',
    deleteApiV1OrgsOrgIdTemplatesTemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/templates/:template_id/clone',
    postApiV1OrgsOrgIdTemplatesTemplateIdCloneHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/tickets',
    getApiV1OrgsOrgIdTicketsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/tickets',
    postApiV1OrgsOrgIdTicketsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/tickets/count',
    getApiV1OrgsOrgIdTicketsCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/tickets/:ticket_id',
    getApiV1OrgsOrgIdTicketsTicketIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/orgs/:org_id/tickets/:ticket_id',
    putApiV1OrgsOrgIdTicketsTicketIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/tickets/:ticket_id/comments',
    postApiV1OrgsOrgIdTicketsTicketIdCommentsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/troubleshoot',
    getApiV1OrgsOrgIdTroubleshootHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/vpns',
    getApiV1OrgsOrgIdVpnsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/vpns',
    postApiV1OrgsOrgIdVpnsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/vpns/:vpn_id',
    getApiV1OrgsOrgIdVpnsVpnIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/orgs/:org_id/vpns/:vpn_id',
    putApiV1OrgsOrgIdVpnsVpnIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/orgs/:org_id/vpns/:vpn_id',
    deleteApiV1OrgsOrgIdVpnsVpnIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/webhooks',
    getApiV1OrgsOrgIdWebhooksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/webhooks',
    postApiV1OrgsOrgIdWebhooksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/webhooks/:webhook_id',
    getApiV1OrgsOrgIdWebhooksWebhookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/orgs/:org_id/webhooks/:webhook_id',
    putApiV1OrgsOrgIdWebhooksWebhookIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/orgs/:org_id/webhooks/:webhook_id',
    deleteApiV1OrgsOrgIdWebhooksWebhookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/wired_clients/count',
    getApiV1OrgsOrgIdWiredClientsCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/wired_clients/search',
    getApiV1OrgsOrgIdWiredClientsSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/wlans',
    getApiV1OrgsOrgIdWlansHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/wlans',
    postApiV1OrgsOrgIdWlansHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/wlans/derived',
    getApiV1OrgsOrgIdWlansDerivedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/wlans/:wlan_id',
    getApiV1OrgsOrgIdWlansWlanIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/orgs/:org_id/wlans/:wlan_id',
    putApiV1OrgsOrgIdWlansWlanIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/orgs/:org_id/wlans/:wlan_id',
    deleteApiV1OrgsOrgIdWlansWlanIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/wlans/:wlan_id/portal_image',
    postApiV1OrgsOrgIdWlansWlanIdPortalImageHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/orgs/:org_id/wlans/:wlan_id/portal_image',
    deleteApiV1OrgsOrgIdWlansWlanIdPortalImageHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/orgs/:org_id/wlans/:wlan_id/portal_template',
    putApiV1OrgsOrgIdWlansWlanIdPortalTemplateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/wxrules',
    getApiV1OrgsOrgIdWxrulesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/wxrules',
    postApiV1OrgsOrgIdWxrulesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/wxrules/derived',
    getApiV1OrgsOrgIdWxrulesDerivedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/wxrules/:wxrules_id',
    getApiV1OrgsOrgIdWxrulesWxrulesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/orgs/:org_id/wxrules/:wxrules_id',
    putApiV1OrgsOrgIdWxrulesWxrulesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/orgs/:org_id/wxrules/:wxrules_id',
    deleteApiV1OrgsOrgIdWxrulesWxrulesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/wxtags',
    getApiV1OrgsOrgIdWxtagsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/wxtags',
    postApiV1OrgsOrgIdWxtagsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/wxtags/apps',
    getApiV1OrgsOrgIdWxtagsAppsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/wxtags/:wxtag_id',
    getApiV1OrgsOrgIdWxtagsWxtagIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/orgs/:org_id/wxtags/:wxtag_id',
    putApiV1OrgsOrgIdWxtagsWxtagIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/orgs/:org_id/wxtags/:wxtag_id',
    deleteApiV1OrgsOrgIdWxtagsWxtagIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/wxtags/:wxtag_id/clients',
    getApiV1OrgsOrgIdWxtagsWxtagIdClientsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/wxtunnels',
    getApiV1OrgsOrgIdWxtunnelsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/orgs/:org_id/wxtunnels',
    postApiV1OrgsOrgIdWxtunnelsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/orgs/:org_id/wxtunnels/:wxtunnel_id',
    getApiV1OrgsOrgIdWxtunnelsWxtunnelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/orgs/:org_id/wxtunnels/:wxtunnel_id',
    putApiV1OrgsOrgIdWxtunnelsWxtunnelIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/orgs/:org_id/wxtunnels/:wxtunnel_id',
    deleteApiV1OrgsOrgIdWxtunnelsWxtunnelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/recover',
    postApiV1RecoverHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/recover/verify/:token',
    postApiV1RecoverVerifyTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/register',
    postApiV1RegisterHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/register/verify/:token',
    postApiV1RegisterVerifyTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/self',
    getApiV1SelfHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/self',
    putApiV1SelfHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/self',
    deleteApiV1SelfHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/self/apitokens',
    getApiV1SelfApitokensHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/self/apitokens',
    postApiV1SelfApitokensHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/self/apitokens/:apitoken_id',
    deleteApiV1SelfApitokensApitokenIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/self/logs',
    getApiV1SelfLogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/self/oauth/:provider',
    getApiV1SelfOauthProviderHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/self/oauth/:provider',
    postApiV1SelfOauthProviderHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/self/subscriptions',
    getApiV1SelfSubscriptionsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/self/two_factor/token',
    getApiV1SelfTwoFactorTokenHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/self/two_factor/verify',
    postApiV1SelfTwoFactorVerifyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/self/update',
    postApiV1SelfUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/self/update/verify/:token',
    getApiV1SelfUpdateVerifyTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id',
    getApiV1SitesSiteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/sites/:site_id',
    putApiV1SitesSiteIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/sites/:site_id',
    deleteApiV1SitesSiteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/alarms/ack',
    postApiV1SitesSiteIdAlarmsAckHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/alarms/ack_all',
    postApiV1SitesSiteIdAlarmsAckAllHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/alarms/count',
    getApiV1SitesSiteIdAlarmsCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/alarms/search',
    getApiV1SitesSiteIdAlarmsSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/alarms/unack',
    postApiV1SitesSiteIdAlarmsUnackHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/alarms/unack_all',
    postApiV1SitesSiteIdAlarmsUnackAllHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/alarms/:alarm_id/ack',
    postApiV1SitesSiteIdAlarmsAlarmIdAckHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/alarms/:alarm_id/unack',
    postApiV1SitesSiteIdAlarmsAlarmIdUnackHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/anomaly/client/:client_mac/:metric',
    getApiV1SitesSiteIdAnomalyClientClientMacMetricHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/anomaly/device/:device_mac/:metric',
    getApiV1SitesSiteIdAnomalyDeviceDeviceMacMetricHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/anomaly/:metric',
    getApiV1SitesSiteIdAnomalyMetricHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/apps',
    getApiV1SitesSiteIdAppsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/assetfilters',
    getApiV1SitesSiteIdAssetfiltersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/assetfilters',
    postApiV1SitesSiteIdAssetfiltersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/assetfilters/:assetfilter_id',
    getApiV1SitesSiteIdAssetfiltersAssetfilterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/sites/:site_id/assetfilters/:assetfilter_id',
    putApiV1SitesSiteIdAssetfiltersAssetfilterIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/sites/:site_id/assetfilters/:assetfilter_id',
    deleteApiV1SitesSiteIdAssetfiltersAssetfilterIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/assets',
    getApiV1SitesSiteIdAssetsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/assets',
    postApiV1SitesSiteIdAssetsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/assets/import',
    postApiV1SitesSiteIdAssetsImportHandler(async (c, { param, query, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/assets/:asset_id',
    getApiV1SitesSiteIdAssetsAssetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/sites/:site_id/assets/:asset_id',
    putApiV1SitesSiteIdAssetsAssetIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/sites/:site_id/assets/:asset_id',
    deleteApiV1SitesSiteIdAssetsAssetIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/beacons',
    getApiV1SitesSiteIdBeaconsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/beacons',
    postApiV1SitesSiteIdBeaconsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/beacons/:beacon_id',
    getApiV1SitesSiteIdBeaconsBeaconIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/sites/:site_id/beacons/:beacon_id',
    putApiV1SitesSiteIdBeaconsBeaconIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/sites/:site_id/beacons/:beacon_id',
    deleteApiV1SitesSiteIdBeaconsBeaconIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/call/events/count',
    getApiV1SitesSiteIdCallEventsCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/call/events/search',
    getApiV1SitesSiteIdCallEventsSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/clients/count',
    getApiV1SitesSiteIdClientsCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/clients/disconnect',
    postApiV1SitesSiteIdClientsDisconnectHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/clients/events/count',
    getApiV1SitesSiteIdClientsEventsCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/clients/events/search',
    getApiV1SitesSiteIdClientsEventsSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/clients/search',
    getApiV1SitesSiteIdClientsSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/clients/sessions/count',
    getApiV1SitesSiteIdClientsSessionsCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/clients/sessions/search',
    getApiV1SitesSiteIdClientsSessionsSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/clients/unauthorize',
    postApiV1SitesSiteIdClientsUnauthorizeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/clients/:client_mac/disconnect',
    postApiV1SitesSiteIdClientsClientMacDisconnectHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/clients/:client_mac/events',
    getApiV1SitesSiteIdClientsClientMacEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/clients/:client_mac/unauthorize',
    postApiV1SitesSiteIdClientsClientMacUnauthorizeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/devices',
    getApiV1SitesSiteIdDevicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/devices',
    postApiV1SitesSiteIdDevicesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/devices/ap_channels',
    getApiV1SitesSiteIdDevicesApChannelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/devices/config_history/count',
    getApiV1SitesSiteIdDevicesConfigHistoryCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/devices/config_history/search',
    getApiV1SitesSiteIdDevicesConfigHistorySearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/devices/count',
    getApiV1SitesSiteIdDevicesCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/devices/events/count',
    getApiV1SitesSiteIdDevicesEventsCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/devices/events/search',
    getApiV1SitesSiteIdDevicesEventsSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/devices/export',
    getApiV1SitesSiteIdDevicesExportHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/devices/import',
    postApiV1SitesSiteIdDevicesImportHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/devices/last_config/count',
    getApiV1SitesSiteIdDevicesLastConfigCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/devices/last_config/search',
    getApiV1SitesSiteIdDevicesLastConfigSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/devices/reprovision',
    postApiV1SitesSiteIdDevicesReprovisionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/devices/reset_radio_config',
    postApiV1SitesSiteIdDevicesResetRadioConfigHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/devices/restart',
    postApiV1SitesSiteIdDevicesRestartHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/devices/search',
    getApiV1SitesSiteIdDevicesSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/devices/upgrade',
    getApiV1SitesSiteIdDevicesUpgradeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/devices/upgrade',
    postApiV1SitesSiteIdDevicesUpgradeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/devices/upgrade/:upgrade_id',
    getApiV1SitesSiteIdDevicesUpgradeUpgradeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/devices/upgrade/:upgrade_id/cancel',
    postApiV1SitesSiteIdDevicesUpgradeUpgradeIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/devices/versions',
    getApiV1SitesSiteIdDevicesVersionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/devices/zerioze',
    postApiV1SitesSiteIdDevicesZeriozeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/devices/:device_id',
    getApiV1SitesSiteIdDevicesDeviceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/sites/:site_id/devices/:device_id',
    putApiV1SitesSiteIdDevicesDeviceIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/sites/:site_id/devices/:device_id',
    deleteApiV1SitesSiteIdDevicesDeviceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/arp',
    postApiV1SitesSiteIdDevicesDeviceIdArpHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/bounce_port',
    postApiV1SitesSiteIdDevicesDeviceIdBouncePortHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/cable_test',
    postApiV1SitesSiteIdDevicesDeviceIdCableTestHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/check_radius_server',
    postApiV1SitesSiteIdDevicesDeviceIdCheckRadiusServerHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/clear_arp',
    postApiV1SitesSiteIdDevicesDeviceIdClearArpHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/clear_bgp',
    postApiV1SitesSiteIdDevicesDeviceIdClearBgpHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/clear_bpdu_error',
    postApiV1SitesSiteIdDevicesDeviceIdClearBpduErrorHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/clear_macs',
    postApiV1SitesSiteIdDevicesDeviceIdClearMacsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/devices/:device_id/config_cmd',
    getApiV1SitesSiteIdDevicesDeviceIdConfigCmdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/sites/:site_id/devices/:device_id/ha',
    putApiV1SitesSiteIdDevicesDeviceIdHaHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/ha',
    postApiV1SitesSiteIdDevicesDeviceIdHaHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/sites/:site_id/devices/:device_id/ha',
    deleteApiV1SitesSiteIdDevicesDeviceIdHaHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/image:image_number',
    postApiV1SitesSiteIdDevicesDeviceIdImageImageNumberHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/sites/:site_id/devices/:device_id/image:image_number',
    deleteApiV1SitesSiteIdDevicesDeviceIdImageImageNumberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/devices/:device_id/iot',
    getApiV1SitesSiteIdDevicesDeviceIdIotHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/sites/:site_id/devices/:device_id/iot',
    putApiV1SitesSiteIdDevicesDeviceIdIotHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/sites/:site_id/devices/:device_id/local_port_config',
    putApiV1SitesSiteIdDevicesDeviceIdLocalPortConfigHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/sites/:site_id/devices/:device_id/local_port_config',
    deleteApiV1SitesSiteIdDevicesDeviceIdLocalPortConfigHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/locate',
    postApiV1SitesSiteIdDevicesDeviceIdLocateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/ping',
    postApiV1SitesSiteIdDevicesDeviceIdPingHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/poll_stats',
    postApiV1SitesSiteIdDevicesDeviceIdPollStatsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/release_dhcp',
    postApiV1SitesSiteIdDevicesDeviceIdReleaseDhcpHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/request_ztp_password',
    postApiV1SitesSiteIdDevicesDeviceIdRequestZtpPasswordHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/resolve_dns',
    postApiV1SitesSiteIdDevicesDeviceIdResolveDnsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/restart',
    postApiV1SitesSiteIdDevicesDeviceIdRestartHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/service_ping',
    postApiV1SitesSiteIdDevicesDeviceIdServicePingHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/show_route',
    postApiV1SitesSiteIdDevicesDeviceIdShowRouteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/show_session',
    postApiV1SitesSiteIdDevicesDeviceIdShowSessionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/snapshot',
    postApiV1SitesSiteIdDevicesDeviceIdSnapshotHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/support',
    postApiV1SitesSiteIdDevicesDeviceIdSupportHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/synthetic_test',
    postApiV1SitesSiteIdDevicesDeviceIdSyntheticTestHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/traceroute',
    postApiV1SitesSiteIdDevicesDeviceIdTracerouteHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/unlocate',
    postApiV1SitesSiteIdDevicesDeviceIdUnlocateHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/upgrade',
    postApiV1SitesSiteIdDevicesDeviceIdUpgradeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/devices/:device_id/vc',
    getApiV1SitesSiteIdDevicesDeviceIdVcHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/sites/:site_id/devices/:device_id/vc',
    putApiV1SitesSiteIdDevicesDeviceIdVcHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/vc',
    postApiV1SitesSiteIdDevicesDeviceIdVcHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/sites/:site_id/devices/:device_id/vc',
    deleteApiV1SitesSiteIdDevicesDeviceIdVcHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/devices/:device_id/vc/vc_port',
    postApiV1SitesSiteIdDevicesDeviceIdVcVcPortHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/events/fast_roam',
    getApiV1SitesSiteIdEventsFastRoamHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/events/interference',
    getApiV1SitesSiteIdEventsInterferenceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/events/system/count',
    getApiV1SitesSiteIdEventsSystemCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/events/system/search',
    getApiV1SitesSiteIdEventsSystemSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/evpn_topologies',
    getApiV1SitesSiteIdEvpnTopologiesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/evpn_topologies',
    postApiV1SitesSiteIdEvpnTopologiesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/evpn_topologies/:evpn_topology_id',
    getApiV1SitesSiteIdEvpnTopologiesEvpnTopologyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/sites/:site_id/evpn_topologies/:evpn_topology_id',
    putApiV1SitesSiteIdEvpnTopologiesEvpnTopologyIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/sites/:site_id/evpn_topologies/:evpn_topology_id',
    deleteApiV1SitesSiteIdEvpnTopologiesEvpnTopologyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/guests',
    getApiV1SitesSiteIdGuestsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/guests/count',
    getApiV1SitesSiteIdGuestsCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/guests/search',
    getApiV1SitesSiteIdGuestsSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/guests/:guest_mac',
    getApiV1SitesSiteIdGuestsGuestMacHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/sites/:site_id/guests/:guest_mac',
    putApiV1SitesSiteIdGuestsGuestMacHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/sites/:site_id/guests/:guest_mac',
    deleteApiV1SitesSiteIdGuestsGuestMacHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/insights/client/:client_mac/:metric',
    getApiV1SitesSiteIdInsightsClientClientMacMetricHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/insights/device/:device_mac/:metric',
    getApiV1SitesSiteIdInsightsDeviceDeviceMacMetricHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/insights/rogues',
    getApiV1SitesSiteIdInsightsRoguesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/insights/rogues/clients',
    getApiV1SitesSiteIdInsightsRoguesClientsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/insights/:metric',
    getApiV1SitesSiteIdInsightsMetricHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/licenses/usages',
    getApiV1SitesSiteIdLicensesUsagesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/location/coverage',
    getApiV1SitesSiteIdLocationCoverageHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/location/ml/current',
    getApiV1SitesSiteIdLocationMlCurrentHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/location/ml/defaults',
    getApiV1SitesSiteIdLocationMlDefaultsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/sites/:site_id/location/ml/device/:device_id',
    putApiV1SitesSiteIdLocationMlDeviceDeviceIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/sites/:site_id/location/ml/device/:device_id',
    deleteApiV1SitesSiteIdLocationMlDeviceDeviceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/sites/:site_id/location/ml/map/:map_id',
    putApiV1SitesSiteIdLocationMlMapMapIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/sites/:site_id/location/ml/map/:map_id',
    deleteApiV1SitesSiteIdLocationMlMapMapIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/location/ml/reset/map/:map_id',
    postApiV1SitesSiteIdLocationMlResetMapMapIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/location/ml/updates',
    getApiV1SitesSiteIdLocationMlUpdatesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/maps',
    getApiV1SitesSiteIdMapsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/maps',
    postApiV1SitesSiteIdMapsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/maps/import',
    postApiV1SitesSiteIdMapsImportHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/maps/:map_id',
    getApiV1SitesSiteIdMapsMapIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/sites/:site_id/maps/:map_id',
    putApiV1SitesSiteIdMapsMapIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/sites/:site_id/maps/:map_id',
    deleteApiV1SitesSiteIdMapsMapIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/auto_orient',
    postApiV1SitesSiteIdMapsMapIdAutoOrientHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/sites/:site_id/maps/:map_id/auto_orient',
    deleteApiV1SitesSiteIdMapsMapIdAutoOrientHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/maps/:map_id/auto_placement',
    getApiV1SitesSiteIdMapsMapIdAutoPlacementHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/auto_placement',
    postApiV1SitesSiteIdMapsMapIdAutoPlacementHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/sites/:site_id/maps/:map_id/auto_placement',
    deleteApiV1SitesSiteIdMapsMapIdAutoPlacementHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/clear_auto_orient',
    postApiV1SitesSiteIdMapsMapIdClearAutoOrientHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/clear_autoplacement',
    postApiV1SitesSiteIdMapsMapIdClearAutoplacementHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/image',
    postApiV1SitesSiteIdMapsMapIdImageHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/sites/:site_id/maps/:map_id/image',
    deleteApiV1SitesSiteIdMapsMapIdImageHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/replace',
    postApiV1SitesSiteIdMapsMapIdReplaceHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/revert_auto_orient',
    postApiV1SitesSiteIdMapsMapIdRevertAutoOrientHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/revert_autoplacement',
    postApiV1SitesSiteIdMapsMapIdRevertAutoplacementHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/set_map',
    postApiV1SitesSiteIdMapsMapIdSetMapHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/maps/:map_id/wayfinding/import',
    postApiV1SitesSiteIdMapsMapIdWayfindingImportHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/mxedges',
    getApiV1SitesSiteIdMxedgesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/mxedges',
    postApiV1SitesSiteIdMxedgesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/mxedges/:mxedge_id',
    getApiV1SitesSiteIdMxedgesMxedgeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/sites/:site_id/mxedges/:mxedge_id',
    putApiV1SitesSiteIdMxedgesMxedgeIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/sites/:site_id/mxedges/:mxedge_id',
    deleteApiV1SitesSiteIdMxedgesMxedgeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/mxedges/:mxedge_id/support',
    postApiV1SitesSiteIdMxedgesMxedgeIdSupportHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/mxtunnels/:mxtunnel_id/preempt_aps',
    postApiV1SitesSiteIdMxtunnelsMxtunnelIdPreemptApsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/otherdevices',
    getApiV1SitesSiteIdOtherdevicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/pcaps',
    getApiV1SitesSiteIdPcapsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/pcaps/capture',
    getApiV1SitesSiteIdPcapsCaptureHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/pcaps/capture',
    postApiV1SitesSiteIdPcapsCaptureHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/sites/:site_id/pcaps/capture',
    deleteApiV1SitesSiteIdPcapsCaptureHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/psks',
    getApiV1SitesSiteIdPsksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/sites/:site_id/psks',
    putApiV1SitesSiteIdPsksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/psks',
    postApiV1SitesSiteIdPsksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/psks/import',
    postApiV1SitesSiteIdPsksImportHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/psks/:psk_id',
    getApiV1SitesSiteIdPsksPskIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/sites/:site_id/psks/:psk_id',
    putApiV1SitesSiteIdPsksPskIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/sites/:site_id/psks/:psk_id',
    deleteApiV1SitesSiteIdPsksPskIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/rfdiags',
    getApiV1SitesSiteIdRfdiagsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/rfdiags',
    postApiV1SitesSiteIdRfdiagsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/rfdiags/:rfdiag_id',
    getApiV1SitesSiteIdRfdiagsRfdiagIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/sites/:site_id/rfdiags/:rfdiag_id',
    putApiV1SitesSiteIdRfdiagsRfdiagIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/sites/:site_id/rfdiags/:rfdiag_id',
    deleteApiV1SitesSiteIdRfdiagsRfdiagIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/rfdiags/:rfdiag_id/download',
    getApiV1SitesSiteIdRfdiagsRfdiagIdDownloadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/rfdiags/:rfdiag_id/stop',
    postApiV1SitesSiteIdRfdiagsRfdiagIdStopHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/rogues/events/count',
    getApiV1SitesSiteIdRoguesEventsCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/rogues/events/search',
    getApiV1SitesSiteIdRoguesEventsSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/rogues/:rogue_bssid',
    getApiV1SitesSiteIdRoguesRogueBssidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/rogues/:rogue_bssid/deauth_clients',
    postApiV1SitesSiteIdRoguesRogueBssidDeauthClientsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/rrm/current',
    getApiV1SitesSiteIdRrmCurrentHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/rrm/current/devices/:device_id/band/:band',
    getApiV1SitesSiteIdRrmCurrentDevicesDeviceIdBandBandHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/rrm/events',
    getApiV1SitesSiteIdRrmEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/rrm/optimize',
    postApiV1SitesSiteIdRrmOptimizeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/rssizones',
    getApiV1SitesSiteIdRssizonesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/rssizones',
    postApiV1SitesSiteIdRssizonesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/rssizones/:rssizone_id',
    getApiV1SitesSiteIdRssizonesRssizoneIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/sites/:site_id/rssizones/:rssizone_id',
    putApiV1SitesSiteIdRssizonesRssizoneIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/sites/:site_id/rssizones/:rssizone_id',
    deleteApiV1SitesSiteIdRssizonesRssizoneIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/setting',
    getApiV1SitesSiteIdSettingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/sites/:site_id/setting',
    putApiV1SitesSiteIdSettingHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/setting/blacklist',
    postApiV1SitesSiteIdSettingBlacklistHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/sites/:site_id/setting/blacklist',
    deleteApiV1SitesSiteIdSettingBlacklistHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/setting/watched_station',
    postApiV1SitesSiteIdSettingWatchedStationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/sites/:site_id/setting/watched_station',
    deleteApiV1SitesSiteIdSettingWatchedStationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/setting/whitelist',
    postApiV1SitesSiteIdSettingWhitelistHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/sites/:site_id/setting/whitelist',
    deleteApiV1SitesSiteIdSettingWhitelistHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/skyatp/events/count',
    getApiV1SitesSiteIdSkyatpEventsCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/skyatp/events/search',
    getApiV1SitesSiteIdSkyatpEventsSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/classifier/:classifier/summary',
    getApiV1SitesSiteIdSleScopeScopeIdMetricMetricClassifierClassifierSummaryHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/classifiers',
    getApiV1SitesSiteIdSleScopeScopeIdMetricMetricClassifiersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/histogram',
    getApiV1SitesSiteIdSleScopeScopeIdMetricMetricHistogramHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impact-summary',
    getApiV1SitesSiteIdSleScopeScopeIdMetricMetricImpactSummaryHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-applications',
    getApiV1SitesSiteIdSleScopeScopeIdMetricMetricImpactedApplicationsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-aps',
    getApiV1SitesSiteIdSleScopeScopeIdMetricMetricImpactedApsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-chassis',
    getApiV1SitesSiteIdSleScopeScopeIdMetricMetricImpactedChassisHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-clients',
    getApiV1SitesSiteIdSleScopeScopeIdMetricMetricImpactedClientsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-gateways',
    getApiV1SitesSiteIdSleScopeScopeIdMetricMetricImpactedGatewaysHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-interfaces',
    getApiV1SitesSiteIdSleScopeScopeIdMetricMetricImpactedInterfacesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-switches',
    getApiV1SitesSiteIdSleScopeScopeIdMetricMetricImpactedSwitchesHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/impacted-users',
    getApiV1SitesSiteIdSleScopeScopeIdMetricMetricImpactedUsersHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/summary',
    getApiV1SitesSiteIdSleScopeScopeIdMetricMetricSummaryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/threshold',
    getApiV1SitesSiteIdSleScopeScopeIdMetricMetricThresholdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/threshold',
    putApiV1SitesSiteIdSleScopeScopeIdMetricMetricThresholdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metric/:metric/threshold',
    postApiV1SitesSiteIdSleScopeScopeIdMetricMetricThresholdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/api/v1/sites/:site_id/sle/:scope/:scope_id/metrics',
    getApiV1SitesSiteIdSleScopeScopeIdMetricsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/ssr/upgrade/:upgrade_id',
    getApiV1SitesSiteIdSsrUpgradeUpgradeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/ssr/:device_id/upgrade',
    postApiV1SitesSiteIdSsrDeviceIdUpgradeHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/stats',
    getApiV1SitesSiteIdStatsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/stats/apps/count',
    getApiV1SitesSiteIdStatsAppsCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/stats/assets',
    getApiV1SitesSiteIdStatsAssetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/stats/assets/asset_id',
    getApiV1SitesSiteIdStatsAssetsAssetIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/stats/assets/count',
    getApiV1SitesSiteIdStatsAssetsCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/stats/assets/search',
    getApiV1SitesSiteIdStatsAssetsSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/stats/beacons',
    getApiV1SitesSiteIdStatsBeaconsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/stats/bgp_peers/count',
    getApiV1SitesSiteIdStatsBgpPeersCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/stats/bgp_peers/search',
    getApiV1SitesSiteIdStatsBgpPeersSearchHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/stats/calls/count',
    getApiV1SitesSiteIdStatsCallsCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/stats/calls/search',
    getApiV1SitesSiteIdStatsCallsSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/stats/clients',
    getApiV1SitesSiteIdStatsClientsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/stats/clients/:client_mac',
    getApiV1SitesSiteIdStatsClientsClientMacHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/stats/devices',
    getApiV1SitesSiteIdStatsDevicesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/stats/devices/:device_id',
    getApiV1SitesSiteIdStatsDevicesDeviceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/stats/devices/:device_id/clients',
    getApiV1SitesSiteIdStatsDevicesDeviceIdClientsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/stats/discovered_assets',
    getApiV1SitesSiteIdStatsDiscoveredAssetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/stats/discovered_switch_metrics/search',
    getApiV1SitesSiteIdStatsDiscoveredSwitchMetricsSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/stats/discovered_switches/count',
    getApiV1SitesSiteIdStatsDiscoveredSwitchesCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/stats/discovered_switches/metrics',
    getApiV1SitesSiteIdStatsDiscoveredSwitchesMetricsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/stats/discovered_switches/search',
    getApiV1SitesSiteIdStatsDiscoveredSwitchesSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/stats/filtered_assets',
    getApiV1SitesSiteIdStatsFilteredAssetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/stats/gateways/metrics',
    getApiV1SitesSiteIdStatsGatewaysMetricsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/stats/maps/:map_id/clients',
    getApiV1SitesSiteIdStatsMapsMapIdClientsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/stats/maps/:map_id/discovered_assets',
    getApiV1SitesSiteIdStatsMapsMapIdDiscoveredAssetsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/stats/maps/:map_id/sdkclients',
    getApiV1SitesSiteIdStatsMapsMapIdSdkclientsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/stats/maps/:map_id/unconnected_clients',
    getApiV1SitesSiteIdStatsMapsMapIdUnconnectedClientsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/stats/mxedges',
    getApiV1SitesSiteIdStatsMxedgesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/stats/mxedges/:mxedge_id',
    getApiV1SitesSiteIdStatsMxedgesMxedgeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/stats/ports/count',
    getApiV1SitesSiteIdStatsPortsCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/stats/ports/search',
    getApiV1SitesSiteIdStatsPortsSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/stats/sdkclients/:sdkclient_id',
    getApiV1SitesSiteIdStatsSdkclientsSdkclientIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/stats/switch_ports/count',
    getApiV1SitesSiteIdStatsSwitchPortsCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/stats/switch_ports/search',
    getApiV1SitesSiteIdStatsSwitchPortsSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/stats/switches/metrics',
    getApiV1SitesSiteIdStatsSwitchesMetricsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/stats/wxrules',
    getApiV1SitesSiteIdStatsWxrulesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/stats/zones',
    getApiV1SitesSiteIdStatsZonesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/stats/:zone_type/:zone_id',
    getApiV1SitesSiteIdStatsZoneTypeZoneIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/subscriptions',
    postApiV1SitesSiteIdSubscriptionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/sites/:site_id/subscriptions',
    deleteApiV1SitesSiteIdSubscriptionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/synthetic_test',
    getApiV1SitesSiteIdSyntheticTestHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/synthetic_test',
    postApiV1SitesSiteIdSyntheticTestHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/uisettings',
    getApiV1SitesSiteIdUisettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/uisettings',
    postApiV1SitesSiteIdUisettingsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/uisettings/derived',
    getApiV1SitesSiteIdUisettingsDerivedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/uisettings/:uisetting_id',
    getApiV1SitesSiteIdUisettingsUisettingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/uisettings/:uisetting_id',
    postApiV1SitesSiteIdUisettingsUisettingIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/sites/:site_id/uisettings/:uisetting_id',
    deleteApiV1SitesSiteIdUisettingsUisettingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/vbeacons',
    getApiV1SitesSiteIdVbeaconsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/vbeacons',
    postApiV1SitesSiteIdVbeaconsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/vbeacons/:vbeacon_id',
    getApiV1SitesSiteIdVbeaconsVbeaconIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/sites/:site_id/vbeacons/:vbeacon_id',
    putApiV1SitesSiteIdVbeaconsVbeaconIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/sites/:site_id/vbeacons/:vbeacon_id',
    deleteApiV1SitesSiteIdVbeaconsVbeaconIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/webhooks',
    getApiV1SitesSiteIdWebhooksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/webhooks',
    postApiV1SitesSiteIdWebhooksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/webhooks/:webhook_id',
    getApiV1SitesSiteIdWebhooksWebhookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/sites/:site_id/webhooks/:webhook_id',
    putApiV1SitesSiteIdWebhooksWebhookIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/sites/:site_id/webhooks/:webhook_id',
    deleteApiV1SitesSiteIdWebhooksWebhookIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/webhooks/:webhook_id/ping',
    postApiV1SitesSiteIdWebhooksWebhookIdPingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/wired_clients/count',
    getApiV1SitesSiteIdWiredClientsCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/wired_clients/search',
    getApiV1SitesSiteIdWiredClientsSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/wlans',
    getApiV1SitesSiteIdWlansHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/wlans',
    postApiV1SitesSiteIdWlansHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/wlans/derived',
    getApiV1SitesSiteIdWlansDerivedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/wlans/:wlan_id',
    getApiV1SitesSiteIdWlansWlanIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/sites/:site_id/wlans/:wlan_id',
    putApiV1SitesSiteIdWlansWlanIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/sites/:site_id/wlans/:wlan_id',
    deleteApiV1SitesSiteIdWlansWlanIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/wlans/:wlan_id/portal_image',
    postApiV1SitesSiteIdWlansWlanIdPortalImageHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/sites/:site_id/wlans/:wlan_id/portal_template',
    putApiV1SitesSiteIdWlansWlanIdPortalTemplateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/wxrules',
    getApiV1SitesSiteIdWxrulesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/wxrules',
    postApiV1SitesSiteIdWxrulesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/wxrules/derived',
    getApiV1SitesSiteIdWxrulesDerivedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/wxrules/:wxrules_id',
    getApiV1SitesSiteIdWxrulesWxrulesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/sites/:site_id/wxrules/:wxrules_id',
    putApiV1SitesSiteIdWxrulesWxrulesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/sites/:site_id/wxrules/:wxrules_id',
    deleteApiV1SitesSiteIdWxrulesWxrulesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/wxtags',
    getApiV1SitesSiteIdWxtagsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/wxtags',
    postApiV1SitesSiteIdWxtagsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/wxtags/apps',
    getApiV1SitesSiteIdWxtagsAppsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/wxtags/:wxtag_id',
    getApiV1SitesSiteIdWxtagsWxtagIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/sites/:site_id/wxtags/:wxtag_id',
    putApiV1SitesSiteIdWxtagsWxtagIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/sites/:site_id/wxtags/:wxtag_id',
    deleteApiV1SitesSiteIdWxtagsWxtagIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/wxtags/:wxtag_id/clients',
    getApiV1SitesSiteIdWxtagsWxtagIdClientsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/wxtunnels',
    getApiV1SitesSiteIdWxtunnelsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/wxtunnels',
    postApiV1SitesSiteIdWxtunnelsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/wxtunnels/:wxtunnel_id',
    getApiV1SitesSiteIdWxtunnelsWxtunnelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/sites/:site_id/wxtunnels/:wxtunnel_id',
    putApiV1SitesSiteIdWxtunnelsWxtunnelIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/sites/:site_id/wxtunnels/:wxtunnel_id',
    deleteApiV1SitesSiteIdWxtunnelsWxtunnelIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/zones',
    getApiV1SitesSiteIdZonesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/sites/:site_id/zones',
    postApiV1SitesSiteIdZonesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/zones/:zone_id',
    getApiV1SitesSiteIdZonesZoneIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/sites/:site_id/zones/:zone_id',
    putApiV1SitesSiteIdZonesZoneIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/sites/:site_id/zones/:zone_id',
    deleteApiV1SitesSiteIdZonesZoneIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/:zone_type/count',
    getApiV1SitesSiteIdZoneTypeCountHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/sites/:site_id/:zone_type/visits/search',
    getApiV1SitesSiteIdZoneTypeVisitsSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/utils/test_telstra',
    getApiV1UtilsTestTelstraHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/utils/test_twilio',
    postApiV1UtilsTestTwilioHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
