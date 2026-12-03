import { Hono } from 'hono'
import {
  getStagesAccountLockdownIndexHandler,
  postStagesAccountLockdownIndexHandler,
  getStagesAccountLockdownStageUuidIndexHandler,
  putStagesAccountLockdownStageUuidIndexHandler,
  deleteStagesAccountLockdownStageUuidIndexHandler,
  patchStagesAccountLockdownStageUuidIndexHandler,
  getStagesAccountLockdownStageUuidUsedByIndexHandler,
  getStagesAllIndexHandler,
  getStagesAllStageUuidIndexHandler,
  deleteStagesAllStageUuidIndexHandler,
  getStagesAllStageUuidUsedByIndexHandler,
  getStagesAllTypesIndexHandler,
  getStagesAllUserSettingsIndexHandler,
  getStagesAuthenticatorDuoIndexHandler,
  postStagesAuthenticatorDuoIndexHandler,
  getStagesAuthenticatorDuoStageUuidIndexHandler,
  putStagesAuthenticatorDuoStageUuidIndexHandler,
  deleteStagesAuthenticatorDuoStageUuidIndexHandler,
  patchStagesAuthenticatorDuoStageUuidIndexHandler,
  postStagesAuthenticatorDuoStageUuidEnrollmentStatusIndexHandler,
  postStagesAuthenticatorDuoStageUuidImportDeviceManualIndexHandler,
  postStagesAuthenticatorDuoStageUuidImportDevicesAutomaticIndexHandler,
  getStagesAuthenticatorDuoStageUuidUsedByIndexHandler,
  getStagesAuthenticatorEmailIndexHandler,
  postStagesAuthenticatorEmailIndexHandler,
  getStagesAuthenticatorEmailStageUuidIndexHandler,
  putStagesAuthenticatorEmailStageUuidIndexHandler,
  deleteStagesAuthenticatorEmailStageUuidIndexHandler,
  patchStagesAuthenticatorEmailStageUuidIndexHandler,
  getStagesAuthenticatorEmailStageUuidUsedByIndexHandler,
  getStagesAuthenticatorEndpointGdtcIndexHandler,
  postStagesAuthenticatorEndpointGdtcIndexHandler,
  getStagesAuthenticatorEndpointGdtcStageUuidIndexHandler,
  putStagesAuthenticatorEndpointGdtcStageUuidIndexHandler,
  deleteStagesAuthenticatorEndpointGdtcStageUuidIndexHandler,
  patchStagesAuthenticatorEndpointGdtcStageUuidIndexHandler,
  getStagesAuthenticatorEndpointGdtcStageUuidUsedByIndexHandler,
  getStagesAuthenticatorSmsIndexHandler,
  postStagesAuthenticatorSmsIndexHandler,
  getStagesAuthenticatorSmsStageUuidIndexHandler,
  putStagesAuthenticatorSmsStageUuidIndexHandler,
  deleteStagesAuthenticatorSmsStageUuidIndexHandler,
  patchStagesAuthenticatorSmsStageUuidIndexHandler,
  getStagesAuthenticatorSmsStageUuidUsedByIndexHandler,
  getStagesAuthenticatorStaticIndexHandler,
  postStagesAuthenticatorStaticIndexHandler,
  getStagesAuthenticatorStaticStageUuidIndexHandler,
  putStagesAuthenticatorStaticStageUuidIndexHandler,
  deleteStagesAuthenticatorStaticStageUuidIndexHandler,
  patchStagesAuthenticatorStaticStageUuidIndexHandler,
  getStagesAuthenticatorStaticStageUuidUsedByIndexHandler,
  getStagesAuthenticatorTotpIndexHandler,
  postStagesAuthenticatorTotpIndexHandler,
  getStagesAuthenticatorTotpStageUuidIndexHandler,
  putStagesAuthenticatorTotpStageUuidIndexHandler,
  deleteStagesAuthenticatorTotpStageUuidIndexHandler,
  patchStagesAuthenticatorTotpStageUuidIndexHandler,
  getStagesAuthenticatorTotpStageUuidUsedByIndexHandler,
  getStagesAuthenticatorValidateIndexHandler,
  postStagesAuthenticatorValidateIndexHandler,
  getStagesAuthenticatorValidateStageUuidIndexHandler,
  putStagesAuthenticatorValidateStageUuidIndexHandler,
  deleteStagesAuthenticatorValidateStageUuidIndexHandler,
  patchStagesAuthenticatorValidateStageUuidIndexHandler,
  getStagesAuthenticatorValidateStageUuidUsedByIndexHandler,
  getStagesAuthenticatorWebauthnIndexHandler,
  postStagesAuthenticatorWebauthnIndexHandler,
  getStagesAuthenticatorWebauthnStageUuidIndexHandler,
  putStagesAuthenticatorWebauthnStageUuidIndexHandler,
  deleteStagesAuthenticatorWebauthnStageUuidIndexHandler,
  patchStagesAuthenticatorWebauthnStageUuidIndexHandler,
  getStagesAuthenticatorWebauthnStageUuidUsedByIndexHandler,
  getStagesAuthenticatorWebauthnDeviceTypesIndexHandler,
  getStagesAuthenticatorWebauthnDeviceTypesAaguidIndexHandler,
  getStagesCaptchaIndexHandler,
  postStagesCaptchaIndexHandler,
  getStagesCaptchaStageUuidIndexHandler,
  putStagesCaptchaStageUuidIndexHandler,
  deleteStagesCaptchaStageUuidIndexHandler,
  patchStagesCaptchaStageUuidIndexHandler,
  getStagesCaptchaStageUuidUsedByIndexHandler,
  getStagesConsentIndexHandler,
  postStagesConsentIndexHandler,
  getStagesConsentStageUuidIndexHandler,
  putStagesConsentStageUuidIndexHandler,
  deleteStagesConsentStageUuidIndexHandler,
  patchStagesConsentStageUuidIndexHandler,
  getStagesConsentStageUuidUsedByIndexHandler,
  getStagesDenyIndexHandler,
  postStagesDenyIndexHandler,
  getStagesDenyStageUuidIndexHandler,
  putStagesDenyStageUuidIndexHandler,
  deleteStagesDenyStageUuidIndexHandler,
  patchStagesDenyStageUuidIndexHandler,
  getStagesDenyStageUuidUsedByIndexHandler,
  getStagesDummyIndexHandler,
  postStagesDummyIndexHandler,
  getStagesDummyStageUuidIndexHandler,
  putStagesDummyStageUuidIndexHandler,
  deleteStagesDummyStageUuidIndexHandler,
  patchStagesDummyStageUuidIndexHandler,
  getStagesDummyStageUuidUsedByIndexHandler,
  getStagesEmailIndexHandler,
  postStagesEmailIndexHandler,
  getStagesEmailStageUuidIndexHandler,
  putStagesEmailStageUuidIndexHandler,
  deleteStagesEmailStageUuidIndexHandler,
  patchStagesEmailStageUuidIndexHandler,
  getStagesEmailStageUuidUsedByIndexHandler,
  getStagesEmailTemplatesIndexHandler,
  getStagesEndpointsIndexHandler,
  postStagesEndpointsIndexHandler,
  getStagesEndpointsStageUuidIndexHandler,
  putStagesEndpointsStageUuidIndexHandler,
  deleteStagesEndpointsStageUuidIndexHandler,
  patchStagesEndpointsStageUuidIndexHandler,
  getStagesEndpointsStageUuidUsedByIndexHandler,
  getStagesIdentificationIndexHandler,
  postStagesIdentificationIndexHandler,
  getStagesIdentificationStageUuidIndexHandler,
  putStagesIdentificationStageUuidIndexHandler,
  deleteStagesIdentificationStageUuidIndexHandler,
  patchStagesIdentificationStageUuidIndexHandler,
  getStagesIdentificationStageUuidUsedByIndexHandler,
  getStagesInvitationInvitationsIndexHandler,
  postStagesInvitationInvitationsIndexHandler,
  getStagesInvitationInvitationsInviteUuidIndexHandler,
  putStagesInvitationInvitationsInviteUuidIndexHandler,
  deleteStagesInvitationInvitationsInviteUuidIndexHandler,
  patchStagesInvitationInvitationsInviteUuidIndexHandler,
  postStagesInvitationInvitationsInviteUuidSendEmailIndexHandler,
  getStagesInvitationInvitationsInviteUuidUsedByIndexHandler,
  getStagesInvitationStagesIndexHandler,
  postStagesInvitationStagesIndexHandler,
  getStagesInvitationStagesStageUuidIndexHandler,
  putStagesInvitationStagesStageUuidIndexHandler,
  deleteStagesInvitationStagesStageUuidIndexHandler,
  patchStagesInvitationStagesStageUuidIndexHandler,
  getStagesInvitationStagesStageUuidUsedByIndexHandler,
  getStagesMtlsIndexHandler,
  postStagesMtlsIndexHandler,
  getStagesMtlsStageUuidIndexHandler,
  putStagesMtlsStageUuidIndexHandler,
  deleteStagesMtlsStageUuidIndexHandler,
  patchStagesMtlsStageUuidIndexHandler,
  getStagesMtlsStageUuidUsedByIndexHandler,
  getStagesPasswordIndexHandler,
  postStagesPasswordIndexHandler,
  getStagesPasswordStageUuidIndexHandler,
  putStagesPasswordStageUuidIndexHandler,
  deleteStagesPasswordStageUuidIndexHandler,
  patchStagesPasswordStageUuidIndexHandler,
  getStagesPasswordStageUuidUsedByIndexHandler,
  getStagesPromptPromptsIndexHandler,
  postStagesPromptPromptsIndexHandler,
  getStagesPromptPromptsPromptUuidIndexHandler,
  putStagesPromptPromptsPromptUuidIndexHandler,
  deleteStagesPromptPromptsPromptUuidIndexHandler,
  patchStagesPromptPromptsPromptUuidIndexHandler,
  getStagesPromptPromptsPromptUuidUsedByIndexHandler,
  postStagesPromptPromptsPreviewIndexHandler,
  getStagesPromptStagesIndexHandler,
  postStagesPromptStagesIndexHandler,
  getStagesPromptStagesStageUuidIndexHandler,
  putStagesPromptStagesStageUuidIndexHandler,
  deleteStagesPromptStagesStageUuidIndexHandler,
  patchStagesPromptStagesStageUuidIndexHandler,
  getStagesPromptStagesStageUuidUsedByIndexHandler,
  getStagesRedirectIndexHandler,
  postStagesRedirectIndexHandler,
  getStagesRedirectStageUuidIndexHandler,
  putStagesRedirectStageUuidIndexHandler,
  deleteStagesRedirectStageUuidIndexHandler,
  patchStagesRedirectStageUuidIndexHandler,
  getStagesRedirectStageUuidUsedByIndexHandler,
  getStagesSourceIndexHandler,
  postStagesSourceIndexHandler,
  getStagesSourceStageUuidIndexHandler,
  putStagesSourceStageUuidIndexHandler,
  deleteStagesSourceStageUuidIndexHandler,
  patchStagesSourceStageUuidIndexHandler,
  getStagesSourceStageUuidUsedByIndexHandler,
  getStagesUserDeleteIndexHandler,
  postStagesUserDeleteIndexHandler,
  getStagesUserDeleteStageUuidIndexHandler,
  putStagesUserDeleteStageUuidIndexHandler,
  deleteStagesUserDeleteStageUuidIndexHandler,
  patchStagesUserDeleteStageUuidIndexHandler,
  getStagesUserDeleteStageUuidUsedByIndexHandler,
  getStagesUserLoginIndexHandler,
  postStagesUserLoginIndexHandler,
  getStagesUserLoginStageUuidIndexHandler,
  putStagesUserLoginStageUuidIndexHandler,
  deleteStagesUserLoginStageUuidIndexHandler,
  patchStagesUserLoginStageUuidIndexHandler,
  getStagesUserLoginStageUuidUsedByIndexHandler,
  getStagesUserLogoutIndexHandler,
  postStagesUserLogoutIndexHandler,
  getStagesUserLogoutStageUuidIndexHandler,
  putStagesUserLogoutStageUuidIndexHandler,
  deleteStagesUserLogoutStageUuidIndexHandler,
  patchStagesUserLogoutStageUuidIndexHandler,
  getStagesUserLogoutStageUuidUsedByIndexHandler,
  getStagesUserWriteIndexHandler,
  postStagesUserWriteIndexHandler,
  getStagesUserWriteStageUuidIndexHandler,
  putStagesUserWriteStageUuidIndexHandler,
  deleteStagesUserWriteStageUuidIndexHandler,
  patchStagesUserWriteStageUuidIndexHandler,
  getStagesUserWriteStageUuidUsedByIndexHandler,
} from '../routes'

export const stagesHandler = new Hono()
  .get(
    '/stages/account_lockdown/',
    getStagesAccountLockdownIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stages/account_lockdown/',
    postStagesAccountLockdownIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/account_lockdown/:stage_uuid/',
    getStagesAccountLockdownStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/stages/account_lockdown/:stage_uuid/',
    putStagesAccountLockdownStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/stages/account_lockdown/:stage_uuid/',
    deleteStagesAccountLockdownStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/stages/account_lockdown/:stage_uuid/',
    patchStagesAccountLockdownStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/account_lockdown/:stage_uuid/used_by/',
    getStagesAccountLockdownStageUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/all/',
    getStagesAllIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/all/:stage_uuid/',
    getStagesAllStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/stages/all/:stage_uuid/',
    deleteStagesAllStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/all/:stage_uuid/used_by/',
    getStagesAllStageUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/all/types/',
    getStagesAllTypesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/all/user_settings/',
    getStagesAllUserSettingsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/authenticator/duo/',
    getStagesAuthenticatorDuoIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stages/authenticator/duo/',
    postStagesAuthenticatorDuoIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/authenticator/duo/:stage_uuid/',
    getStagesAuthenticatorDuoStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/stages/authenticator/duo/:stage_uuid/',
    putStagesAuthenticatorDuoStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/stages/authenticator/duo/:stage_uuid/',
    deleteStagesAuthenticatorDuoStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/stages/authenticator/duo/:stage_uuid/',
    patchStagesAuthenticatorDuoStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stages/authenticator/duo/:stage_uuid/enrollment_status/',
    postStagesAuthenticatorDuoStageUuidEnrollmentStatusIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stages/authenticator/duo/:stage_uuid/import_device_manual/',
    postStagesAuthenticatorDuoStageUuidImportDeviceManualIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/stages/authenticator/duo/:stage_uuid/import_devices_automatic/',
    postStagesAuthenticatorDuoStageUuidImportDevicesAutomaticIndexHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/stages/authenticator/duo/:stage_uuid/used_by/',
    getStagesAuthenticatorDuoStageUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/authenticator/email/',
    getStagesAuthenticatorEmailIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stages/authenticator/email/',
    postStagesAuthenticatorEmailIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/authenticator/email/:stage_uuid/',
    getStagesAuthenticatorEmailStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/stages/authenticator/email/:stage_uuid/',
    putStagesAuthenticatorEmailStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/stages/authenticator/email/:stage_uuid/',
    deleteStagesAuthenticatorEmailStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/stages/authenticator/email/:stage_uuid/',
    patchStagesAuthenticatorEmailStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/authenticator/email/:stage_uuid/used_by/',
    getStagesAuthenticatorEmailStageUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/authenticator/endpoint_gdtc/',
    getStagesAuthenticatorEndpointGdtcIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stages/authenticator/endpoint_gdtc/',
    postStagesAuthenticatorEndpointGdtcIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/authenticator/endpoint_gdtc/:stage_uuid/',
    getStagesAuthenticatorEndpointGdtcStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/stages/authenticator/endpoint_gdtc/:stage_uuid/',
    putStagesAuthenticatorEndpointGdtcStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/stages/authenticator/endpoint_gdtc/:stage_uuid/',
    deleteStagesAuthenticatorEndpointGdtcStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/stages/authenticator/endpoint_gdtc/:stage_uuid/',
    patchStagesAuthenticatorEndpointGdtcStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/authenticator/endpoint_gdtc/:stage_uuid/used_by/',
    getStagesAuthenticatorEndpointGdtcStageUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/authenticator/sms/',
    getStagesAuthenticatorSmsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stages/authenticator/sms/',
    postStagesAuthenticatorSmsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/authenticator/sms/:stage_uuid/',
    getStagesAuthenticatorSmsStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/stages/authenticator/sms/:stage_uuid/',
    putStagesAuthenticatorSmsStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/stages/authenticator/sms/:stage_uuid/',
    deleteStagesAuthenticatorSmsStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/stages/authenticator/sms/:stage_uuid/',
    patchStagesAuthenticatorSmsStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/authenticator/sms/:stage_uuid/used_by/',
    getStagesAuthenticatorSmsStageUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/authenticator/static/',
    getStagesAuthenticatorStaticIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stages/authenticator/static/',
    postStagesAuthenticatorStaticIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/authenticator/static/:stage_uuid/',
    getStagesAuthenticatorStaticStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/stages/authenticator/static/:stage_uuid/',
    putStagesAuthenticatorStaticStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/stages/authenticator/static/:stage_uuid/',
    deleteStagesAuthenticatorStaticStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/stages/authenticator/static/:stage_uuid/',
    patchStagesAuthenticatorStaticStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/authenticator/static/:stage_uuid/used_by/',
    getStagesAuthenticatorStaticStageUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/authenticator/totp/',
    getStagesAuthenticatorTotpIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stages/authenticator/totp/',
    postStagesAuthenticatorTotpIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/authenticator/totp/:stage_uuid/',
    getStagesAuthenticatorTotpStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/stages/authenticator/totp/:stage_uuid/',
    putStagesAuthenticatorTotpStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/stages/authenticator/totp/:stage_uuid/',
    deleteStagesAuthenticatorTotpStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/stages/authenticator/totp/:stage_uuid/',
    patchStagesAuthenticatorTotpStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/authenticator/totp/:stage_uuid/used_by/',
    getStagesAuthenticatorTotpStageUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/authenticator/validate/',
    getStagesAuthenticatorValidateIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stages/authenticator/validate/',
    postStagesAuthenticatorValidateIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/authenticator/validate/:stage_uuid/',
    getStagesAuthenticatorValidateStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/stages/authenticator/validate/:stage_uuid/',
    putStagesAuthenticatorValidateStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/stages/authenticator/validate/:stage_uuid/',
    deleteStagesAuthenticatorValidateStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/stages/authenticator/validate/:stage_uuid/',
    patchStagesAuthenticatorValidateStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/authenticator/validate/:stage_uuid/used_by/',
    getStagesAuthenticatorValidateStageUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/authenticator/webauthn/',
    getStagesAuthenticatorWebauthnIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stages/authenticator/webauthn/',
    postStagesAuthenticatorWebauthnIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/authenticator/webauthn/:stage_uuid/',
    getStagesAuthenticatorWebauthnStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/stages/authenticator/webauthn/:stage_uuid/',
    putStagesAuthenticatorWebauthnStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/stages/authenticator/webauthn/:stage_uuid/',
    deleteStagesAuthenticatorWebauthnStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/stages/authenticator/webauthn/:stage_uuid/',
    patchStagesAuthenticatorWebauthnStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/authenticator/webauthn/:stage_uuid/used_by/',
    getStagesAuthenticatorWebauthnStageUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/authenticator/webauthn_device_types/',
    getStagesAuthenticatorWebauthnDeviceTypesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/authenticator/webauthn_device_types/:aaguid/',
    getStagesAuthenticatorWebauthnDeviceTypesAaguidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/captcha/',
    getStagesCaptchaIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stages/captcha/',
    postStagesCaptchaIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/captcha/:stage_uuid/',
    getStagesCaptchaStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/stages/captcha/:stage_uuid/',
    putStagesCaptchaStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/stages/captcha/:stage_uuid/',
    deleteStagesCaptchaStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/stages/captcha/:stage_uuid/',
    patchStagesCaptchaStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/captcha/:stage_uuid/used_by/',
    getStagesCaptchaStageUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/consent/',
    getStagesConsentIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stages/consent/',
    postStagesConsentIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/consent/:stage_uuid/',
    getStagesConsentStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/stages/consent/:stage_uuid/',
    putStagesConsentStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/stages/consent/:stage_uuid/',
    deleteStagesConsentStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/stages/consent/:stage_uuid/',
    patchStagesConsentStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/consent/:stage_uuid/used_by/',
    getStagesConsentStageUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/deny/',
    getStagesDenyIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stages/deny/',
    postStagesDenyIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/deny/:stage_uuid/',
    getStagesDenyStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/stages/deny/:stage_uuid/',
    putStagesDenyStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/stages/deny/:stage_uuid/',
    deleteStagesDenyStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/stages/deny/:stage_uuid/',
    patchStagesDenyStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/deny/:stage_uuid/used_by/',
    getStagesDenyStageUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/dummy/',
    getStagesDummyIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stages/dummy/',
    postStagesDummyIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/dummy/:stage_uuid/',
    getStagesDummyStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/stages/dummy/:stage_uuid/',
    putStagesDummyStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/stages/dummy/:stage_uuid/',
    deleteStagesDummyStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/stages/dummy/:stage_uuid/',
    patchStagesDummyStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/dummy/:stage_uuid/used_by/',
    getStagesDummyStageUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/email/',
    getStagesEmailIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stages/email/',
    postStagesEmailIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/email/:stage_uuid/',
    getStagesEmailStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/stages/email/:stage_uuid/',
    putStagesEmailStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/stages/email/:stage_uuid/',
    deleteStagesEmailStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/stages/email/:stage_uuid/',
    patchStagesEmailStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/email/:stage_uuid/used_by/',
    getStagesEmailStageUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/email/templates/',
    getStagesEmailTemplatesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/endpoints/',
    getStagesEndpointsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stages/endpoints/',
    postStagesEndpointsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/endpoints/:stage_uuid/',
    getStagesEndpointsStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/stages/endpoints/:stage_uuid/',
    putStagesEndpointsStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/stages/endpoints/:stage_uuid/',
    deleteStagesEndpointsStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/stages/endpoints/:stage_uuid/',
    patchStagesEndpointsStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/endpoints/:stage_uuid/used_by/',
    getStagesEndpointsStageUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/identification/',
    getStagesIdentificationIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stages/identification/',
    postStagesIdentificationIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/identification/:stage_uuid/',
    getStagesIdentificationStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/stages/identification/:stage_uuid/',
    putStagesIdentificationStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/stages/identification/:stage_uuid/',
    deleteStagesIdentificationStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/stages/identification/:stage_uuid/',
    patchStagesIdentificationStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/identification/:stage_uuid/used_by/',
    getStagesIdentificationStageUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/invitation/invitations/',
    getStagesInvitationInvitationsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stages/invitation/invitations/',
    postStagesInvitationInvitationsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/invitation/invitations/:invite_uuid/',
    getStagesInvitationInvitationsInviteUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/stages/invitation/invitations/:invite_uuid/',
    putStagesInvitationInvitationsInviteUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/stages/invitation/invitations/:invite_uuid/',
    deleteStagesInvitationInvitationsInviteUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/stages/invitation/invitations/:invite_uuid/',
    patchStagesInvitationInvitationsInviteUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stages/invitation/invitations/:invite_uuid/send_email/',
    postStagesInvitationInvitationsInviteUuidSendEmailIndexHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/stages/invitation/invitations/:invite_uuid/used_by/',
    getStagesInvitationInvitationsInviteUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/invitation/stages/',
    getStagesInvitationStagesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stages/invitation/stages/',
    postStagesInvitationStagesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/invitation/stages/:stage_uuid/',
    getStagesInvitationStagesStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/stages/invitation/stages/:stage_uuid/',
    putStagesInvitationStagesStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/stages/invitation/stages/:stage_uuid/',
    deleteStagesInvitationStagesStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/stages/invitation/stages/:stage_uuid/',
    patchStagesInvitationStagesStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/invitation/stages/:stage_uuid/used_by/',
    getStagesInvitationStagesStageUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/mtls/',
    getStagesMtlsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stages/mtls/',
    postStagesMtlsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/mtls/:stage_uuid/',
    getStagesMtlsStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/stages/mtls/:stage_uuid/',
    putStagesMtlsStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/stages/mtls/:stage_uuid/',
    deleteStagesMtlsStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/stages/mtls/:stage_uuid/',
    patchStagesMtlsStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/mtls/:stage_uuid/used_by/',
    getStagesMtlsStageUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/password/',
    getStagesPasswordIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stages/password/',
    postStagesPasswordIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/password/:stage_uuid/',
    getStagesPasswordStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/stages/password/:stage_uuid/',
    putStagesPasswordStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/stages/password/:stage_uuid/',
    deleteStagesPasswordStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/stages/password/:stage_uuid/',
    patchStagesPasswordStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/password/:stage_uuid/used_by/',
    getStagesPasswordStageUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/prompt/prompts/',
    getStagesPromptPromptsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stages/prompt/prompts/',
    postStagesPromptPromptsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/prompt/prompts/:prompt_uuid/',
    getStagesPromptPromptsPromptUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/stages/prompt/prompts/:prompt_uuid/',
    putStagesPromptPromptsPromptUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/stages/prompt/prompts/:prompt_uuid/',
    deleteStagesPromptPromptsPromptUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/stages/prompt/prompts/:prompt_uuid/',
    patchStagesPromptPromptsPromptUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/prompt/prompts/:prompt_uuid/used_by/',
    getStagesPromptPromptsPromptUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stages/prompt/prompts/preview/',
    postStagesPromptPromptsPreviewIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/prompt/stages/',
    getStagesPromptStagesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stages/prompt/stages/',
    postStagesPromptStagesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/prompt/stages/:stage_uuid/',
    getStagesPromptStagesStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/stages/prompt/stages/:stage_uuid/',
    putStagesPromptStagesStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/stages/prompt/stages/:stage_uuid/',
    deleteStagesPromptStagesStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/stages/prompt/stages/:stage_uuid/',
    patchStagesPromptStagesStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/prompt/stages/:stage_uuid/used_by/',
    getStagesPromptStagesStageUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/redirect/',
    getStagesRedirectIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stages/redirect/',
    postStagesRedirectIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/redirect/:stage_uuid/',
    getStagesRedirectStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/stages/redirect/:stage_uuid/',
    putStagesRedirectStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/stages/redirect/:stage_uuid/',
    deleteStagesRedirectStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/stages/redirect/:stage_uuid/',
    patchStagesRedirectStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/redirect/:stage_uuid/used_by/',
    getStagesRedirectStageUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/source/',
    getStagesSourceIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stages/source/',
    postStagesSourceIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/source/:stage_uuid/',
    getStagesSourceStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/stages/source/:stage_uuid/',
    putStagesSourceStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/stages/source/:stage_uuid/',
    deleteStagesSourceStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/stages/source/:stage_uuid/',
    patchStagesSourceStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/source/:stage_uuid/used_by/',
    getStagesSourceStageUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/user_delete/',
    getStagesUserDeleteIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stages/user_delete/',
    postStagesUserDeleteIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/user_delete/:stage_uuid/',
    getStagesUserDeleteStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/stages/user_delete/:stage_uuid/',
    putStagesUserDeleteStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/stages/user_delete/:stage_uuid/',
    deleteStagesUserDeleteStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/stages/user_delete/:stage_uuid/',
    patchStagesUserDeleteStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/user_delete/:stage_uuid/used_by/',
    getStagesUserDeleteStageUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/user_login/',
    getStagesUserLoginIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stages/user_login/',
    postStagesUserLoginIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/user_login/:stage_uuid/',
    getStagesUserLoginStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/stages/user_login/:stage_uuid/',
    putStagesUserLoginStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/stages/user_login/:stage_uuid/',
    deleteStagesUserLoginStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/stages/user_login/:stage_uuid/',
    patchStagesUserLoginStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/user_login/:stage_uuid/used_by/',
    getStagesUserLoginStageUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/user_logout/',
    getStagesUserLogoutIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stages/user_logout/',
    postStagesUserLogoutIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/user_logout/:stage_uuid/',
    getStagesUserLogoutStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/stages/user_logout/:stage_uuid/',
    putStagesUserLogoutStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/stages/user_logout/:stage_uuid/',
    deleteStagesUserLogoutStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/stages/user_logout/:stage_uuid/',
    patchStagesUserLogoutStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/user_logout/:stage_uuid/used_by/',
    getStagesUserLogoutStageUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/user_write/',
    getStagesUserWriteIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/stages/user_write/',
    postStagesUserWriteIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/user_write/:stage_uuid/',
    getStagesUserWriteStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/stages/user_write/:stage_uuid/',
    putStagesUserWriteStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/stages/user_write/:stage_uuid/',
    deleteStagesUserWriteStageUuidIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/stages/user_write/:stage_uuid/',
    patchStagesUserWriteStageUuidIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stages/user_write/:stage_uuid/used_by/',
    getStagesUserWriteStageUuidUsedByIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
