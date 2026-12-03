import { Hono } from 'hono'
import {
  postV1AccountAadhaarGenerateOTPHandler,
  postV1AccountAadhaarVerifyOTPHandler,
  getV1AccountBenefitsHandler,
  postV1AccountChangePasswdByAadhaarHandler,
  postV1AccountChangePasswdByMobileHandler,
  getV1AccountChangePasswdGenerateAadhaarOTPHandler,
  getV1AccountChangePasswdGenerateMobileOTPHandler,
  postV1AccountChangePasswordHandler,
  getV1AccountGetCardHandler,
  getV1AccountGetPngCardHandler,
  getV1AccountGetSvgCardHandler,
  getV1AccountProfileHandler,
  postV1AccountProfileHandler,
  deleteV1AccountProfileHandler,
  getV1AccountQrCodeHandler,
  postV1AccountTokenHandler,
  postV1AuthAuthPasswordHandler,
  postV1AuthAuthWithMobileHandler,
  postV1AuthAuthWithMobileTokenHandler,
  getV1AuthCertHandler,
  postV1AuthConfirmWithAadhaarBioHandler,
  postV1AuthConfirmWithAadhaarOtpHandler,
  postV1AuthConfirmWithDemographicsHandler,
  postV1AuthConfirmWithMobileOTPHandler,
  postV1AuthConfirmWithPasswordHandler,
  postV1AuthInitHandler,
  postV1AuthResendAuthOTPHandler,
  postV1ForgotHealthIdAadhaarHandler,
  postV1ForgotHealthIdAadhaarGenerateOtpHandler,
  postV1ForgotHealthIdMobileHandler,
  postV1ForgotHealthIdMobileGenerateOtpHandler,
  getV1HaLgdDistrictsHandler,
  getV1HaLgdStatesHandler,
  getV1HaTagsHandler,
  postV1HaTagsHandler,
  deleteV1HaTagsHandler,
  postV1HealthFacilityAuthenticateHandler,
  postV1HealthFacilityChangePasswordHandler,
  postV1HealthFacilityCreateHealthIdWithPreVerifiedHandler,
  postV1HealthFacilityGeneratePasswordHandler,
  postV1HealthFacilityGenerateOtpHandler,
  getV1HealthFacilityGetSvgCardHandler,
  postV1HealthFacilityResetPasswordHandler,
  postV1HidBenefitAadhaarGenerateOtpHandler,
  postV1HidBenefitAadhaarVerifyAadharOtpHandler,
  postV1HidBenefitAadhaarVerifyBioHandler,
  postV1HidBenefitCreateHealthIdDemoAuthHandler,
  postV1HidBenefitDelinkHandler,
  postV1HidBenefitLinkHandler,
  postV1HidBenefitMobileCreateHealthIdHandler,
  postV1HidBenefitMobileGenerateOtpHandler,
  postV1HidBenefitNotifyBenefitHandler,
  postV1HidBenefitSearchAadhaarHandler,
  postV1HidBenefitSearchHealthIdNumberHandler,
  postV1HidBenefitUpdateMobileHandler,
  postV1HidBenefitUpdateProfileHandler,
  postV1HidBenefitUpdateStatusHandler,
  postV1RegistrationAadhaarCreateHealthIdWithAadhaarOtpHandler,
  postV1RegistrationAadhaarCreateHealthIdWithPreVerifiedHandler,
  postV1RegistrationAadhaarGenerateMobileOTPHandler,
  postV1RegistrationAadhaarGenerateOtpHandler,
  postV1RegistrationAadhaarResendAadhaarOtpHandler,
  postV1RegistrationAadhaarSearchAadharHandler,
  postV1RegistrationAadhaarVerifyBioHandler,
  postV1RegistrationAadhaarVerifyMobileOTPHandler,
  postV1RegistrationAadhaarVerifyOTPHandler,
  postV1RegistrationMobileCreateHealthIdHandler,
  postV1RegistrationMobileGenerateOtpHandler,
  postV1RegistrationMobileResendOtpHandler,
  postV1RegistrationMobileVerifyOtpHandler,
  postV1SearchExistsByHealthIdHandler,
  postV1SearchSearchByHealthIdHandler,
  postV1SearchSearchByMobileHandler,
} from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/account/aadhaar/generateOTP',
    postV1AccountAadhaarGenerateOTPHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/account/aadhaar/verifyOTP',
    postV1AccountAadhaarVerifyOTPHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/account/benefits',
    getV1AccountBenefitsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/account/change/passwd/byAadhaar',
    postV1AccountChangePasswdByAadhaarHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/account/change/passwd/byMobile',
    postV1AccountChangePasswdByMobileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/account/change/passwd/generateAadhaarOTP',
    getV1AccountChangePasswdGenerateAadhaarOTPHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/account/change/passwd/generateMobileOTP',
    getV1AccountChangePasswdGenerateMobileOTPHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/account/change/password',
    postV1AccountChangePasswordHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/account/getCard',
    getV1AccountGetCardHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/account/getPngCard',
    getV1AccountGetPngCardHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/account/getSvgCard',
    getV1AccountGetSvgCardHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/account/profile',
    getV1AccountProfileHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/account/profile',
    postV1AccountProfileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/account/profile',
    deleteV1AccountProfileHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/account/qrCode',
    getV1AccountQrCodeHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/account/token',
    postV1AccountTokenHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/auth/authPassword',
    postV1AuthAuthPasswordHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/auth/authWithMobile',
    postV1AuthAuthWithMobileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/auth/authWithMobileToken',
    postV1AuthAuthWithMobileTokenHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/auth/cert',
    getV1AuthCertHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/auth/confirmWithAadhaarBio',
    postV1AuthConfirmWithAadhaarBioHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/auth/confirmWithAadhaarOtp',
    postV1AuthConfirmWithAadhaarOtpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/auth/confirmWithDemographics',
    postV1AuthConfirmWithDemographicsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/auth/confirmWithMobileOTP',
    postV1AuthConfirmWithMobileOTPHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/auth/confirmWithPassword',
    postV1AuthConfirmWithPasswordHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/auth/init',
    postV1AuthInitHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/auth/resendAuthOTP',
    postV1AuthResendAuthOTPHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/forgot/healthId/aadhaar',
    postV1ForgotHealthIdAadhaarHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/forgot/healthId/aadhaar/generateOtp',
    postV1ForgotHealthIdAadhaarGenerateOtpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/forgot/healthId/mobile',
    postV1ForgotHealthIdMobileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/forgot/healthId/mobile/generateOtp',
    postV1ForgotHealthIdMobileGenerateOtpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/ha/lgd/districts',
    getV1HaLgdDistrictsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/ha/lgd/states',
    getV1HaLgdStatesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/ha/tags',
    getV1HaTagsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/ha/tags',
    postV1HaTagsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/ha/tags',
    deleteV1HaTagsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/health/facility/authenticate',
    postV1HealthFacilityAuthenticateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/health/facility/change/password',
    postV1HealthFacilityChangePasswordHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/health/facility/createHealthIdWithPreVerified',
    postV1HealthFacilityCreateHealthIdWithPreVerifiedHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/health/facility/generate/password',
    postV1HealthFacilityGeneratePasswordHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/health/facility/generateOtp',
    postV1HealthFacilityGenerateOtpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/health/facility/getSvgCard',
    getV1HealthFacilityGetSvgCardHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/health/facility/reset/password',
    postV1HealthFacilityResetPasswordHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/hid/benefit/aadhaar/generateOtp',
    postV1HidBenefitAadhaarGenerateOtpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/hid/benefit/aadhaar/verifyAadharOtp',
    postV1HidBenefitAadhaarVerifyAadharOtpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/hid/benefit/aadhaar/verifyBio',
    postV1HidBenefitAadhaarVerifyBioHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/hid/benefit/createHealthId/demo/auth',
    postV1HidBenefitCreateHealthIdDemoAuthHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/hid/benefit/delink',
    postV1HidBenefitDelinkHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/hid/benefit/link',
    postV1HidBenefitLinkHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/hid/benefit/mobile/createHealthId',
    postV1HidBenefitMobileCreateHealthIdHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/hid/benefit/mobile/generateOtp',
    postV1HidBenefitMobileGenerateOtpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/hid/benefit/notify/benefit',
    postV1HidBenefitNotifyBenefitHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/hid/benefit/search/aadhaar',
    postV1HidBenefitSearchAadhaarHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/hid/benefit/search/healthIdNumber',
    postV1HidBenefitSearchHealthIdNumberHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/hid/benefit/update/mobile',
    postV1HidBenefitUpdateMobileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/hid/benefit/update/profile',
    postV1HidBenefitUpdateProfileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/hid/benefit/update/status',
    postV1HidBenefitUpdateStatusHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/registration/aadhaar/createHealthIdWithAadhaarOtp',
    postV1RegistrationAadhaarCreateHealthIdWithAadhaarOtpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/registration/aadhaar/createHealthIdWithPreVerified',
    postV1RegistrationAadhaarCreateHealthIdWithPreVerifiedHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v1/registration/aadhaar/generateMobileOTP',
    postV1RegistrationAadhaarGenerateMobileOTPHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/registration/aadhaar/generateOtp',
    postV1RegistrationAadhaarGenerateOtpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/registration/aadhaar/resendAadhaarOtp',
    postV1RegistrationAadhaarResendAadhaarOtpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/registration/aadhaar/search/aadhar',
    postV1RegistrationAadhaarSearchAadharHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/registration/aadhaar/verifyBio',
    postV1RegistrationAadhaarVerifyBioHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/registration/aadhaar/verifyMobileOTP',
    postV1RegistrationAadhaarVerifyMobileOTPHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/registration/aadhaar/verifyOTP',
    postV1RegistrationAadhaarVerifyOTPHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/registration/mobile/createHealthId',
    postV1RegistrationMobileCreateHealthIdHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/registration/mobile/generateOtp',
    postV1RegistrationMobileGenerateOtpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/registration/mobile/resendOtp',
    postV1RegistrationMobileResendOtpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/registration/mobile/verifyOtp',
    postV1RegistrationMobileVerifyOtpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/search/existsByHealthId',
    postV1SearchExistsByHealthIdHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/search/searchByHealthId',
    postV1SearchSearchByHealthIdHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/search/searchByMobile',
    postV1SearchSearchByMobileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
