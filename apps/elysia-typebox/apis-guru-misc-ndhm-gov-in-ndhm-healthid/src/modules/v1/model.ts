import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  generatereKycAadharOTPUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
    'x-token': t.String(),
  }),
  verifyAadharOTPOnlyUsingPOST_1Headers: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
    'x-token': t.String(),
  }),
  getBenefitsUsingGETHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
    'x-token': t.String(),
  }),
  changePasswordViaAadharUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
    'x-token': t.String(),
  }),
  changePasswordViaMobileUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
    'x-token': t.String(),
  }),
  generateAadharOTPUsingGETHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
    'x-token': t.String(),
  }),
  generateMobileOTPUsingGETHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
    'x-token': t.String(),
  }),
  changePasswordViaUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
    'x-token': t.String(),
  }),
  generateCardUsingGETHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
    'x-token': t.String(),
  }),
  generatePngCardUsingGETHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
    'x-token': t.String(),
  }),
  generateSvgCardUsingGETHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
    'x-token': t.String(),
  }),
  getAccountInformationUsingGETHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
    'x-token': t.String(),
  }),
  updateAccountInformationUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
    'x-token': t.String(),
  }),
  deleteAccountUsingDELETEHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
    'x-token': t.String(),
  }),
  getQrCodeUsingGETHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
    'x-token': t.String(),
  }),
  validateTokenUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  authenticateWithPasswordUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  authenticateUserUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  authWithMobileTokenUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  certUsingGETHeaders: t.Object({ 'accept-language': t.Optional(t.String({ default: 'en-US' })) }),
  confirmWithAadhaarBioUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  confirmWithAadhaarOtpUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  confirmWithDemographicsUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  confirmWithMobileUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  authAccountPasswordRequestUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  initiateAuthUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  resendAuthMobileOTPUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  retrievalHealthIdByAadharUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  generateAadharOTPUsingPOST_1Headers: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  retrievalHealthIdByMobileUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  generateMobileOTPUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  getDistrictsInStateUsingGETQuery: t.Object({ stateCode: t.String() }),
  getDistrictsInStateUsingGETHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  getStatesUsingGETHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  getTagsUsingGETHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
    'x-token': t.String(),
  }),
  addTagUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  deleteTagUsingDELETEHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  authenticateHealthFacilityUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  changePasswordUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  createAadhaarAccountUsingPOST_1Headers: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  generatePasswordUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  generateFacilityOTPUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
    'x-token': t.String(),
  }),
  generateSvgCardUsingGET_1Headers: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
    'health-id': t.String(),
    'x-token': t.String(),
  }),
  resetPasswordUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  generateAadharOTPUsingPOST_2Headers: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  verifyAadharOtpUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  verifyBioUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  createHealthIdByDemoAuthUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  delinkHidBenefitUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  linkHidBenefitUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  createHealthIdByMobileUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  generateMobileOtpUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  notifyBenefitUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  findByAadharUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  findByHealthIdUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  updateMobileInformationUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  updateAccountInformationUsingPOST_1Headers: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  updateStatusUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  verifyAadharOTPUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  createAadhaarAccountUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  generateMobileOTPForTxnUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  generateAadharOTPUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  resendAadharOTPUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  getHealthIdNumbersByAadharUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  verifyAadharBioUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  verifyMobileOTPForTxnUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  verifyAadharOTPOnlyUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  verifyUserViaMobileUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  generateMobileOTPUsingPOST_1Headers: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  resentOtpUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  verifyMobileOTPUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  searchUserByUseridUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  searchUserByAccountUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
  searchUserByMobileUsingPOSTHeaders: t.Object({
    'accept-language': t.Optional(t.String({ default: 'en-US' })),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
