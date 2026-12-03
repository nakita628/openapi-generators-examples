import { Hono } from 'hono'
import {
  getVersionApplicationIDConnectedClientBusinessesHandler,
  postVersionApplicationIDWhatsappBusinessSolutionHandler,
  getVersionApplicationIDWhatsappBusinessSolutionsHandler,
  postVersionBusinessIDAddPhoneNumbersHandler,
  getVersionBusinessIDHandler,
  getVersionBusinessIDPreverifiedNumbersHandler,
  getVersionBusinessIDClientWhatsappBusinessAccountsHandler,
  postVersionBusinessIDOnboardPartnersToMmLiteHandler,
  getVersionBusinessIDOwnedWhatsappBusinessAccountsHandler,
  postVersionBusinessIDSharePreverifiedNumbersHandler,
  getVersionPhoneNumberIDBlockUsersHandler,
  postVersionPhoneNumberIDBlockUsersHandler,
  deleteVersionPhoneNumberIDBlockUsersHandler,
  getVersionPhoneNumberIDCallPermissionsHandler,
  postVersionPhoneNumberIDCallsHandler,
  getVersionPhoneNumberIDGroupsHandler,
  postVersionPhoneNumberIDGroupsHandler,
  postVersionPhoneNumberIDMarketingMessagesHandler,
  postVersionPhoneNumberIDMediaHandler,
  postVersionPhoneNumberIDMessagesHandler,
  getVersionPhoneNumberIDMessageQrdlsHandler,
  postVersionPhoneNumberIDMessageQrdlsHandler,
  getVersionPhoneNumberIDMessageQrdlsQRCodeIDHandler,
  deleteVersionPhoneNumberIDMessageQrdlsQRCodeIDHandler,
  postVersionPhoneNumberIDMessagesEncryptedHandler,
  getVersionPhoneNumberIDOfficialBusinessAccountHandler,
  postVersionPhoneNumberIDOfficialBusinessAccountHandler,
  getVersionPhoneNumberIDHandler,
  postVersionPhoneNumberIDHandler,
  postVersionPhoneNumberIDDeregisterHandler,
  getVersionPhoneNumberIDMessageHistoryHandler,
  postVersionPhoneNumberIDRegisterHandler,
  postVersionPhoneNumberIDRequestCodeHandler,
  getVersionPhoneNumberIDSettingsHandler,
  postVersionPhoneNumberIDSettingsHandler,
  postVersionPhoneNumberIDVerifyCodeHandler,
  getVersionPhoneNumberIDWhatsappBusinessEncryptionHandler,
  postVersionPhoneNumberIDWhatsappBusinessEncryptionHandler,
  getVersionPhoneNumberIDWhatsappBusinessProfileHandler,
  postVersionPhoneNumberIDWhatsappBusinessProfileHandler,
  getVersionPhoneNumberIDWhatsappCommerceSettingsHandler,
  postVersionPhoneNumberIDWhatsappCommerceSettingsHandler,
  getVersionPhoneNumberIDBusinessComplianceInfoHandler,
  postVersionPhoneNumberIDBusinessComplianceInfoHandler,
  postVersionGroupIdInviteLinkHandler,
  deleteVersionGroupIdInviteLinkHandler,
  getVersionGroupIdJoinRequestsHandler,
  postVersionGroupIdJoinRequestsHandler,
  deleteVersionGroupIdJoinRequestsHandler,
  postVersionGroupIdParticipantsHandler,
  deleteVersionGroupIdParticipantsHandler,
  getVersionGroupIdHandler,
  postVersionGroupIdHandler,
  deleteVersionGroupIdHandler,
  getVersionMediaIDHandler,
  deleteVersionMediaIDHandler,
  getVersionMediaURLHandler,
  getVersionMessageHistoryIDEventsHandler,
  getVersionMigrationIntentIDHandler,
  getVersionPreVerifiedPhoneNumberIDHandler,
  deleteVersionPreVerifiedPhoneNumberIDHandler,
  getVersionPreVerifiedPhoneNumberIDPartnersHandler,
  postVersionPreVerifiedPhoneNumberIDRequestCodeHandler,
  postVersionPreVerifiedPhoneNumberIDVerifyCodeHandler,
  getVersionSolutionIDAccessTokenHandler,
  postVersionSolutionIDAcceptDeactivationRequestHandler,
  postVersionSolutionIDAcceptHandler,
  getVersionSolutionIDHandler,
  postVersionSolutionIDRejectDeactivationRequestHandler,
  postVersionSolutionIDRejectHandler,
  postVersionSolutionIDSendDeactivationRequestHandler,
  getVersionUserIDAssignedWhatsappBusinessAccountsHandler,
  getVersionWhatsAppAccountNumberIDHandler,
  getVersionWhatsAppBusinessAccountIDAssignedUsersHandler,
  postVersionWhatsAppBusinessAccountIDAssignedUsersHandler,
  deleteVersionWhatsAppBusinessAccountIDAssignedUsersHandler,
  postVersionPhoneNumberIDConversationalAutomationHandler,
  getVersionBusinessIDExtendedcreditsHandler,
  getVersionWABAIDFlowsHandler,
  postVersionWABAIDFlowsHandler,
  postVersionWABAIDMigrateFlowsHandler,
  getVersionFlowIDHandler,
  postVersionFlowIDHandler,
  deleteVersionFlowIDHandler,
  getVersionFlowIDAssetsHandler,
  postVersionFlowIDAssetsHandler,
  postVersionFlowIDPublishHandler,
  postVersionFlowIDDeprecateHandler,
  getVersionWABAIDInProgressOnbehalfRequestHandler,
  getVersionOBOMobilityIntentIDHandler,
  postVersionWABAIDOboMobilityIntentHandler,
  getVersionWABAIDPhoneNumbersHandler,
  postVersionWABAIDPhoneNumbersHandler,
  getVersionWABAIDSchedulesHandler,
  postVersionWABAIDSchedulesHandler,
  postVersionWABAIDSetOboMobilityIntentHandler,
  postVersionWABAIDSetSolutionMigrationIntentHandler,
  getVersionWABAIDSolutionsHandler,
  getVersionWABAIDSubscribedAppsHandler,
  postVersionWABAIDSubscribedAppsHandler,
  deleteVersionWABAIDSubscribedAppsHandler,
  getVersionTEMPLATEIDHandler,
  postVersionTEMPLATEIDHandler,
  getVersionWABAIDMessageTemplatesHandler,
  postVersionWABAIDMessageTemplatesHandler,
  deleteVersionWABAIDMessageTemplatesHandler,
  getVersionWABAIDActivitiesHandler,
  getVersionWABAIDHandler,
  postVersionWABAIDHandler,
  getVersionWABABotIDHandler,
  getVersionWhatsAppBusinessProfileIDHandler,
  postVersionWhatsAppBusinessProfileIDHandler,
} from '../routes'

export const versionHandler = new Hono()
  .get(
    '/:Version/:Application-ID/connected_client_businesses',
    getVersionApplicationIDConnectedClientBusinessesHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/:Version/:Application-ID/whatsapp_business_solution',
    postVersionApplicationIDWhatsappBusinessSolutionHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/:Version/:Application-ID/whatsapp_business_solutions',
    getVersionApplicationIDWhatsappBusinessSolutionsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/:Version/:Business-ID/add_phone_numbers',
    postVersionBusinessIDAddPhoneNumbersHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Version/:Business-ID',
    getVersionBusinessIDHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Version/:Business-ID/preverified_numbers',
    getVersionBusinessIDPreverifiedNumbersHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Version/:Business-ID/client_whatsapp_business_accounts',
    getVersionBusinessIDClientWhatsappBusinessAccountsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/:Version/:Business-ID/onboard_partners_to_mm_lite',
    postVersionBusinessIDOnboardPartnersToMmLiteHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Version/:Business-ID/owned_whatsapp_business_accounts',
    getVersionBusinessIDOwnedWhatsappBusinessAccountsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/:Version/:Business-ID/share_preverified_numbers',
    postVersionBusinessIDSharePreverifiedNumbersHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Version/:Phone-Number-ID/block_users',
    getVersionPhoneNumberIDBlockUsersHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:Version/:Phone-Number-ID/block_users',
    postVersionPhoneNumberIDBlockUsersHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:Version/:Phone-Number-ID/block_users',
    deleteVersionPhoneNumberIDBlockUsersHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Version/:Phone-Number-ID/call_permissions',
    getVersionPhoneNumberIDCallPermissionsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:Version/:Phone-Number-ID/calls',
    postVersionPhoneNumberIDCallsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Version/:Phone-Number-ID/groups',
    getVersionPhoneNumberIDGroupsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:Version/:Phone-Number-ID/groups',
    postVersionPhoneNumberIDGroupsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:Version/:Phone-Number-ID/marketing_messages',
    postVersionPhoneNumberIDMarketingMessagesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:Version/:Phone-Number-ID/media',
    postVersionPhoneNumberIDMediaHandler(async (c, { param, header, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:Version/:Phone-Number-ID/messages',
    postVersionPhoneNumberIDMessagesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Version/:Phone-Number-ID/message_qrdls',
    getVersionPhoneNumberIDMessageQrdlsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:Version/:Phone-Number-ID/message_qrdls',
    postVersionPhoneNumberIDMessageQrdlsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Version/:Phone-Number-ID/message_qrdls/:QR-Code-ID',
    getVersionPhoneNumberIDMessageQrdlsQRCodeIDHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:Version/:Phone-Number-ID/message_qrdls/:QR-Code-ID',
    deleteVersionPhoneNumberIDMessageQrdlsQRCodeIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:Version/:Phone-Number-ID/messages_encrypted',
    postVersionPhoneNumberIDMessagesEncryptedHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Version/:Phone-Number-ID/official_business_account',
    getVersionPhoneNumberIDOfficialBusinessAccountHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/:Version/:Phone-Number-ID/official_business_account',
    postVersionPhoneNumberIDOfficialBusinessAccountHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/:Version/:Phone-Number-ID',
    getVersionPhoneNumberIDHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:Version/:Phone-Number-ID',
    postVersionPhoneNumberIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:Version/:Phone-Number-ID/deregister',
    postVersionPhoneNumberIDDeregisterHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Version/:Phone-Number-ID/message_history',
    getVersionPhoneNumberIDMessageHistoryHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:Version/:Phone-Number-ID/register',
    postVersionPhoneNumberIDRegisterHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:Version/:Phone-Number-ID/request_code',
    postVersionPhoneNumberIDRequestCodeHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Version/:Phone-Number-ID/settings',
    getVersionPhoneNumberIDSettingsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:Version/:Phone-Number-ID/settings',
    postVersionPhoneNumberIDSettingsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:Version/:Phone-Number-ID/verify_code',
    postVersionPhoneNumberIDVerifyCodeHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Version/:Phone-Number-ID/whatsapp_business_encryption',
    getVersionPhoneNumberIDWhatsappBusinessEncryptionHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/:Version/:Phone-Number-ID/whatsapp_business_encryption',
    postVersionPhoneNumberIDWhatsappBusinessEncryptionHandler(
      async (c, { param, header, form }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/:Version/:Phone-Number-ID/whatsapp_business_profile',
    getVersionPhoneNumberIDWhatsappBusinessProfileHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/:Version/:Phone-Number-ID/whatsapp_business_profile',
    postVersionPhoneNumberIDWhatsappBusinessProfileHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/:Version/:Phone-Number-ID/whatsapp_commerce_settings',
    getVersionPhoneNumberIDWhatsappCommerceSettingsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:Version/:Phone-Number-ID/whatsapp_commerce_settings',
    postVersionPhoneNumberIDWhatsappCommerceSettingsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/:Version/:Phone-Number-ID/business_compliance_info',
    getVersionPhoneNumberIDBusinessComplianceInfoHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:Version/:Phone-Number-ID/business_compliance_info',
    postVersionPhoneNumberIDBusinessComplianceInfoHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:Version/:group_id/invite_link',
    postVersionGroupIdInviteLinkHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:Version/:group_id/invite_link',
    deleteVersionGroupIdInviteLinkHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Version/:group_id/join_requests',
    getVersionGroupIdJoinRequestsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:Version/:group_id/join_requests',
    postVersionGroupIdJoinRequestsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:Version/:group_id/join_requests',
    deleteVersionGroupIdJoinRequestsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:Version/:group_id/participants',
    postVersionGroupIdParticipantsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:Version/:group_id/participants',
    deleteVersionGroupIdParticipantsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Version/:group_id',
    getVersionGroupIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:Version/:group_id',
    postVersionGroupIdHandler(async (c, { param, header, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:Version/:group_id',
    deleteVersionGroupIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Version/:Media-ID',
    getVersionMediaIDHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:Version/:Media-ID',
    deleteVersionMediaIDHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Version/:Media-URL',
    getVersionMediaURLHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Version/:Message-History-ID/events',
    getVersionMessageHistoryIDEventsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Version/:Migration-Intent-ID',
    getVersionMigrationIntentIDHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Version/:Pre-Verified-Phone-Number-ID',
    getVersionPreVerifiedPhoneNumberIDHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:Version/:Pre-Verified-Phone-Number-ID',
    deleteVersionPreVerifiedPhoneNumberIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Version/:Pre-Verified-Phone-Number-ID/partners',
    getVersionPreVerifiedPhoneNumberIDPartnersHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:Version/:Pre-Verified-Phone-Number-ID/request_code',
    postVersionPreVerifiedPhoneNumberIDRequestCodeHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:Version/:Pre-Verified-Phone-Number-ID/verify_code',
    postVersionPreVerifiedPhoneNumberIDVerifyCodeHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Version/:Solution-ID/access_token',
    getVersionSolutionIDAccessTokenHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:Version/:Solution-ID/accept_deactivation_request',
    postVersionSolutionIDAcceptDeactivationRequestHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/:Version/:Solution-ID/accept',
    postVersionSolutionIDAcceptHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Version/:Solution-ID',
    getVersionSolutionIDHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:Version/:Solution-ID/reject_deactivation_request',
    postVersionSolutionIDRejectDeactivationRequestHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/:Version/:Solution-ID/reject',
    postVersionSolutionIDRejectHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:Version/:Solution-ID/send_deactivation_request',
    postVersionSolutionIDSendDeactivationRequestHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Version/:User-ID/assigned_whatsapp_business_accounts',
    getVersionUserIDAssignedWhatsappBusinessAccountsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/:Version/:WhatsApp-Account-Number-ID',
    getVersionWhatsAppAccountNumberIDHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Version/:WhatsApp-Business-Account-ID/assigned_users',
    getVersionWhatsAppBusinessAccountIDAssignedUsersHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/:Version/:WhatsApp-Business-Account-ID/assigned_users',
    postVersionWhatsAppBusinessAccountIDAssignedUsersHandler(
      async (c, { param, header, form }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/:Version/:WhatsApp-Business-Account-ID/assigned_users',
    deleteVersionWhatsAppBusinessAccountIDAssignedUsersHandler(
      async (c, { param, header, form }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/:Version/:Phone-Number-ID/conversational_automation',
    postVersionPhoneNumberIDConversationalAutomationHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/:Version/:Business-ID/extendedcredits',
    getVersionBusinessIDExtendedcreditsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Version/:WABA-ID/flows',
    getVersionWABAIDFlowsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:Version/:WABA-ID/flows',
    postVersionWABAIDFlowsHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:Version/:WABA-ID/migrate_flows',
    postVersionWABAIDMigrateFlowsHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Version/:Flow-ID',
    getVersionFlowIDHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:Version/:Flow-ID',
    postVersionFlowIDHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:Version/:Flow-ID',
    deleteVersionFlowIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Version/:Flow-ID/assets',
    getVersionFlowIDAssetsHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:Version/:Flow-ID/assets',
    postVersionFlowIDAssetsHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:Version/:Flow-ID/publish',
    postVersionFlowIDPublishHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:Version/:Flow-ID/deprecate',
    postVersionFlowIDDeprecateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Version/:WABA-ID/in_progress_onbehalf_request',
    getVersionWABAIDInProgressOnbehalfRequestHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Version/:OBO-Mobility-Intent-ID',
    getVersionOBOMobilityIntentIDHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:Version/:WABA-ID/obo_mobility_intent',
    postVersionWABAIDOboMobilityIntentHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Version/:WABA-ID/phone_numbers',
    getVersionWABAIDPhoneNumbersHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:Version/:WABA-ID/phone_numbers',
    postVersionWABAIDPhoneNumbersHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Version/:WABA-ID/schedules',
    getVersionWABAIDSchedulesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:Version/:WABA-ID/schedules',
    postVersionWABAIDSchedulesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:Version/:WABA-ID/set_obo_mobility_intent',
    postVersionWABAIDSetOboMobilityIntentHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:Version/:WABA-ID/set_solution_migration_intent',
    postVersionWABAIDSetSolutionMigrationIntentHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Version/:WABA-ID/solutions',
    getVersionWABAIDSolutionsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Version/:WABA-ID/subscribed_apps',
    getVersionWABAIDSubscribedAppsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:Version/:WABA-ID/subscribed_apps',
    postVersionWABAIDSubscribedAppsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:Version/:WABA-ID/subscribed_apps',
    deleteVersionWABAIDSubscribedAppsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Version/:TEMPLATE_ID',
    getVersionTEMPLATEIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:Version/:TEMPLATE_ID',
    postVersionTEMPLATEIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Version/:WABA-ID/message_templates',
    getVersionWABAIDMessageTemplatesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:Version/:WABA-ID/message_templates',
    postVersionWABAIDMessageTemplatesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:Version/:WABA-ID/message_templates',
    deleteVersionWABAIDMessageTemplatesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Version/:WABA-ID/activities',
    getVersionWABAIDActivitiesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Version/:WABA-ID',
    getVersionWABAIDHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:Version/:WABA-ID',
    postVersionWABAIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Version/:WABA-Bot-ID',
    getVersionWABABotIDHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:Version/:WhatsApp-Business-Profile-ID',
    getVersionWhatsAppBusinessProfileIDHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/:Version/:WhatsApp-Business-Profile-ID',
    postVersionWhatsAppBusinessProfileIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
