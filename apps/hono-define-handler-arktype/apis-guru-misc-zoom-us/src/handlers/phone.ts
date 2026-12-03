import { Hono } from 'hono'
import {
  postPhoneAutoReceptionistsHandler,
  patchPhoneAutoReceptionistsAutoReceptionistIdHandler,
  postPhoneAutoReceptionistsAutoReceptionistIdPhoneNumbersHandler,
  deletePhoneAutoReceptionistsAutoReceptionistIdPhoneNumbersHandler,
  deletePhoneAutoReceptionistsAutoReceptionistIdPhoneNumbersPhoneNumberIdHandler,
  getPhoneBlockedListHandler,
  postPhoneBlockedListHandler,
  getPhoneBlockedListBlockedListIdHandler,
  deletePhoneBlockedListBlockedListIdHandler,
  patchPhoneBlockedListBlockedListIdHandler,
  postPhoneByocNumbersHandler,
  getPhoneCallLogsHandler,
  getPhoneCallQueuesHandler,
  postPhoneCallQueuesHandler,
  getPhoneCallQueuesCallQueueIdHandler,
  deletePhoneCallQueuesCallQueueIdHandler,
  patchPhoneCallQueuesCallQueueIdHandler,
  putPhoneCallQueuesCallQueueIdManagerHandler,
  postPhoneCallQueuesCallQueueIdMembersHandler,
  deletePhoneCallQueuesCallQueueIdMembersHandler,
  deletePhoneCallQueuesCallQueueIdMembersMemberIdHandler,
  postPhoneCallQueuesCallQueueIdPhoneNumbersHandler,
  deletePhoneCallQueuesCallQueueIdPhoneNumbersHandler,
  deletePhoneCallQueuesCallQueueIdPhoneNumbersPhoneNumberIdHandler,
  getPhoneCallQueuesCallQueueIdRecordingsHandler,
  getPhoneCallingPlansHandler,
  getPhoneCommonAreaPhonesHandler,
  postPhoneCommonAreaPhonesHandler,
  getPhoneCommonAreaPhonesCommonAreaPhoneIdHandler,
  deletePhoneCommonAreaPhonesCommonAreaPhoneIdHandler,
  patchPhoneCommonAreaPhonesCommonAreaPhoneIdHandler,
  putPhoneCompanyNumberHandler,
  getPhoneDevicesHandler,
  postPhoneDevicesHandler,
  getPhoneDevicesDeviceIdHandler,
  deletePhoneDevicesDeviceIdHandler,
  patchPhoneDevicesDeviceIdHandler,
  getPhoneMetricsCallLogsHandler,
  getPhoneMetricsCallLogsCallIdQosHandler,
  getPhoneMetricsCallLogsCallIdHandler,
  getPhoneNumbersHandler,
  getPhoneNumbersNumberIdHandler,
  patchPhoneNumbersNumberIdHandler,
  getPhoneRecordingsHandler,
  getPhoneReportsOperationlogsHandler,
  getPhoneSettingTemplatesHandler,
  postPhoneSettingTemplatesHandler,
  getPhoneSettingTemplatesTemplateIdHandler,
  patchPhoneSettingTemplatesTemplateIdHandler,
  getPhoneSharedLineGroupsHandler,
  postPhoneSharedLineGroupsHandler,
  getPhoneSharedLineGroupsSharedLineGroupIdHandler,
  deletePhoneSharedLineGroupsSharedLineGroupIdHandler,
  patchPhoneSharedLineGroupsSharedLineGroupIdHandler,
  postPhoneSharedLineGroupsSharedLineGroupIdMembersHandler,
  deletePhoneSharedLineGroupsSharedLineGroupIdMembersHandler,
  deletePhoneSharedLineGroupsSharedLineGroupIdMembersMemberIdHandler,
  postPhoneSharedLineGroupsSharedLineGroupIdPhoneNumbersHandler,
  deletePhoneSharedLineGroupsSharedLineGroupIdPhoneNumbersPhoneNumberIdHandler,
  getPhoneSipTrunkTrunksHandler,
  getPhoneSitesHandler,
  postPhoneSitesHandler,
  getPhoneSitesSiteIdHandler,
  deletePhoneSitesSiteIdHandler,
  patchPhoneSitesSiteIdHandler,
  getPhoneUsersHandler,
  getPhoneUsersUserIdHandler,
  patchPhoneUsersUserIdHandler,
  getPhoneUsersUserIdCallLogsHandler,
  deletePhoneUsersUserIdCallLogsCallLogIdHandler,
  postPhoneUsersUserIdCallingPlansHandler,
  deletePhoneUsersUserIdCallingPlansTypeHandler,
  postPhoneUsersUserIdPhoneNumbersHandler,
  deletePhoneUsersUserIdPhoneNumbersPhoneNumberIdHandler,
  getPhoneUsersUserIdRecordingsHandler,
  getPhoneUsersUserIdSettingsHandler,
  postPhoneUsersUserIdSettingsSettingTypeHandler,
  deletePhoneUsersUserIdSettingsSettingTypeHandler,
  patchPhoneUsersUserIdSettingsSettingTypeHandler,
  getPhoneUsersUserIdVoiceMailsHandler,
  deletePhoneVoiceMailsVoicemailIdHandler,
} from '../routes'

export const phoneHandler = new Hono()
  .post(
    '/phone/auto_receptionists',
    postPhoneAutoReceptionistsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/phone/auto_receptionists/:autoReceptionistId',
    patchPhoneAutoReceptionistsAutoReceptionistIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/phone/auto_receptionists/:autoReceptionistId/phone_numbers',
    postPhoneAutoReceptionistsAutoReceptionistIdPhoneNumbersHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/phone/auto_receptionists/:autoReceptionistId/phone_numbers',
    deletePhoneAutoReceptionistsAutoReceptionistIdPhoneNumbersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/phone/auto_receptionists/:autoReceptionistId/phone_numbers/:phoneNumberId',
    deletePhoneAutoReceptionistsAutoReceptionistIdPhoneNumbersPhoneNumberIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/phone/blocked_list',
    getPhoneBlockedListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/phone/blocked_list',
    postPhoneBlockedListHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/phone/blocked_list/:blockedListId',
    getPhoneBlockedListBlockedListIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/phone/blocked_list/:blockedListId',
    deletePhoneBlockedListBlockedListIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/phone/blocked_list/:blockedListId',
    patchPhoneBlockedListBlockedListIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/phone/byoc_numbers',
    postPhoneByocNumbersHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/phone/call_logs',
    getPhoneCallLogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/phone/call_queues',
    getPhoneCallQueuesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/phone/call_queues',
    postPhoneCallQueuesHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/phone/call_queues/:callQueueId',
    getPhoneCallQueuesCallQueueIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/phone/call_queues/:callQueueId',
    deletePhoneCallQueuesCallQueueIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/phone/call_queues/:callQueueId',
    patchPhoneCallQueuesCallQueueIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/phone/call_queues/:callQueueId/manager',
    putPhoneCallQueuesCallQueueIdManagerHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/phone/call_queues/:callQueueId/members',
    postPhoneCallQueuesCallQueueIdMembersHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/phone/call_queues/:callQueueId/members',
    deletePhoneCallQueuesCallQueueIdMembersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/phone/call_queues/:callQueueId/members/:memberId',
    deletePhoneCallQueuesCallQueueIdMembersMemberIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/phone/call_queues/:callQueueId/phone_numbers',
    postPhoneCallQueuesCallQueueIdPhoneNumbersHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/phone/call_queues/:callQueueId/phone_numbers',
    deletePhoneCallQueuesCallQueueIdPhoneNumbersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/phone/call_queues/:callQueueId/phone_numbers/:phoneNumberId',
    deletePhoneCallQueuesCallQueueIdPhoneNumbersPhoneNumberIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/phone/call_queues/:callQueueId/recordings',
    getPhoneCallQueuesCallQueueIdRecordingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/phone/calling_plans',
    getPhoneCallingPlansHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/phone/common_area_phones',
    getPhoneCommonAreaPhonesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/phone/common_area_phones',
    postPhoneCommonAreaPhonesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/phone/common_area_phones/:commonAreaPhoneId',
    getPhoneCommonAreaPhonesCommonAreaPhoneIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/phone/common_area_phones/:commonAreaPhoneId',
    deletePhoneCommonAreaPhonesCommonAreaPhoneIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/phone/common_area_phones/:commonAreaPhoneId',
    patchPhoneCommonAreaPhonesCommonAreaPhoneIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/phone/company_number',
    putPhoneCompanyNumberHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/phone/devices',
    getPhoneDevicesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/phone/devices',
    postPhoneDevicesHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/phone/devices/:deviceId',
    getPhoneDevicesDeviceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/phone/devices/:deviceId',
    deletePhoneDevicesDeviceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/phone/devices/:deviceId',
    patchPhoneDevicesDeviceIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/phone/metrics/call_logs',
    getPhoneMetricsCallLogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/phone/metrics/call_logs/:callId/qos',
    getPhoneMetricsCallLogsCallIdQosHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/phone/metrics/call_logs/:call_id',
    getPhoneMetricsCallLogsCallIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/phone/numbers',
    getPhoneNumbersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/phone/numbers/:numberId',
    getPhoneNumbersNumberIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/phone/numbers/:numberId',
    patchPhoneNumbersNumberIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/phone/recordings',
    getPhoneRecordingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/phone/reports/operationlogs',
    getPhoneReportsOperationlogsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/phone/setting_templates',
    getPhoneSettingTemplatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/phone/setting_templates',
    postPhoneSettingTemplatesHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/phone/setting_templates/:templateId',
    getPhoneSettingTemplatesTemplateIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/phone/setting_templates/:templateId',
    patchPhoneSettingTemplatesTemplateIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/phone/shared_line_groups',
    getPhoneSharedLineGroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/phone/shared_line_groups',
    postPhoneSharedLineGroupsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/phone/shared_line_groups/:sharedLineGroupId',
    getPhoneSharedLineGroupsSharedLineGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/phone/shared_line_groups/:sharedLineGroupId',
    deletePhoneSharedLineGroupsSharedLineGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/phone/shared_line_groups/:sharedLineGroupId',
    patchPhoneSharedLineGroupsSharedLineGroupIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/phone/shared_line_groups/:sharedLineGroupId/members',
    postPhoneSharedLineGroupsSharedLineGroupIdMembersHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/phone/shared_line_groups/:sharedLineGroupId/members',
    deletePhoneSharedLineGroupsSharedLineGroupIdMembersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/phone/shared_line_groups/:sharedLineGroupId/members/:memberId',
    deletePhoneSharedLineGroupsSharedLineGroupIdMembersMemberIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/phone/shared_line_groups/:sharedLineGroupId/phone_numbers',
    postPhoneSharedLineGroupsSharedLineGroupIdPhoneNumbersHandler(
      async (c, { param, form, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/phone/shared_line_groups/:sharedLineGroupId/phone_numbers/:phoneNumberId',
    deletePhoneSharedLineGroupsSharedLineGroupIdPhoneNumbersPhoneNumberIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/phone/sip_trunk/trunks',
    getPhoneSipTrunkTrunksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/phone/sites',
    getPhoneSitesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/phone/sites',
    postPhoneSitesHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/phone/sites/:siteId',
    getPhoneSitesSiteIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/phone/sites/:siteId',
    deletePhoneSitesSiteIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/phone/sites/:siteId',
    patchPhoneSitesSiteIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/phone/users',
    getPhoneUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/phone/users/:userId',
    getPhoneUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/phone/users/:userId',
    patchPhoneUsersUserIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/phone/users/:userId/call_logs',
    getPhoneUsersUserIdCallLogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/phone/users/:userId/call_logs/:callLogId',
    deletePhoneUsersUserIdCallLogsCallLogIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/phone/users/:userId/calling_plans',
    postPhoneUsersUserIdCallingPlansHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/phone/users/:userId/calling_plans/:type',
    deletePhoneUsersUserIdCallingPlansTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/phone/users/:userId/phone_numbers',
    postPhoneUsersUserIdPhoneNumbersHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/phone/users/:userId/phone_numbers/:phoneNumberId',
    deletePhoneUsersUserIdPhoneNumbersPhoneNumberIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/phone/users/:userId/recordings',
    getPhoneUsersUserIdRecordingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/phone/users/:userId/settings',
    getPhoneUsersUserIdSettingsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/phone/users/:userId/settings/:settingType',
    postPhoneUsersUserIdSettingsSettingTypeHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/phone/users/:userId/settings/:settingType',
    deletePhoneUsersUserIdSettingsSettingTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/phone/users/:userId/settings/:settingType',
    patchPhoneUsersUserIdSettingsSettingTypeHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/phone/users/:userId/voice_mails',
    getPhoneUsersUserIdVoiceMailsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/phone/voice_mails/:voicemailId',
    deletePhoneVoiceMailsVoicemailIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
