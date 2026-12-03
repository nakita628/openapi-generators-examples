import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AadharNumberRequestPayloadSchema,
  AadharOtpGenerateRequestPayLoadSchema,
  AuthAccountAadhaarBioRequestSchema,
  AuthAccountAadhaarOTPRequestSchema,
  AuthAccountMobileOTPRequestSchema,
  AuthAccountWithDemographicsRequestSchema,
  AuthInitRequestSchema,
  AuthMobileOTPRequestSchema,
  AuthWithMobileTxnAndUserDataSchema,
  AuthWithPasswordRequestSchema,
  CreateAccountByVerifiedMobileRequestSchema,
  CreateAccountWithAadhaarOtpSchema,
  CreateAccountWithPreVerifiedAadhaarSchema,
  CreateHIdDemoAuthRequestSchema,
  CreateHealthIdOptRequestSchema,
  CreateHidBiometricRequestSchema,
  CreateHidMobileRequestSchema,
  CreateHidNotifyBenefitRequestSchema,
  GenerateMobileOTPForTxnRequestSchema,
  GenerateMobileOTPRequestSchema,
  HealthFacilityAuthenticationRequestSchema,
  HealthFacilityChangedPasswordRequestSchema,
  HealthFacilityPasswordRequestSchema,
  HidBenefitDelinkRequestPayloadSchema,
  HidBenefitLinkedRequestPayloadSchema,
  HidBenefitNameSearchRequestSchema,
  HidChangePasswordRequestPayloadSchema,
  HidOtpRequestPaylaodSchema,
  HidStatusRequestPayloadSchema,
  HidUpdateAccountRequestSchema,
  HidUpdateMobiletRequestSchema,
  JwtRequestSchema,
  ResendOTPRequestSchema,
  RetriveHealthIdMobilePayLoadSchema,
  SearchByHealthIdRequestSchema,
  SearchByMobileRequestSchema,
  TagRequestSchema,
  UpdateAccountRequestSchema,
  ValidateTokenRequestSchema,
  VerifyAadhaarOtpSchema,
  VerifyAadhaarWithBioSchema,
  VerifyMobileRequestSchema,
} from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/account/aadhaar/generateOTP',
    sValidator('header', type({ 'accept-language?': 'string', 'x-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/account/aadhaar/verifyOTP',
    sValidator('header', type({ 'accept-language?': 'string', 'x-token': 'string' })),
    sValidator('json', VerifyAadhaarOtpSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/account/benefits',
    sValidator('header', type({ 'accept-language?': 'string', 'x-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/account/change/passwd/byAadhaar',
    sValidator('header', type({ 'accept-language?': 'string', 'x-token': 'string' })),
    sValidator('json', HidOtpRequestPaylaodSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/account/change/passwd/byMobile',
    sValidator('header', type({ 'accept-language?': 'string', 'x-token': 'string' })),
    sValidator('json', HidOtpRequestPaylaodSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/account/change/passwd/generateAadhaarOTP',
    sValidator('header', type({ 'accept-language?': 'string', 'x-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/account/change/passwd/generateMobileOTP',
    sValidator('header', type({ 'accept-language?': 'string', 'x-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/account/change/password',
    sValidator('header', type({ 'accept-language?': 'string', 'x-token': 'string' })),
    sValidator('json', HidChangePasswordRequestPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/account/getCard',
    sValidator('header', type({ 'accept-language?': 'string', 'x-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/account/getPngCard',
    sValidator('header', type({ 'accept-language?': 'string', 'x-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/account/getSvgCard',
    sValidator('header', type({ 'accept-language?': 'string', 'x-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/account/profile',
    sValidator('header', type({ 'accept-language?': 'string', 'x-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/account/profile',
    sValidator('header', type({ 'accept-language?': 'string', 'x-token': 'string' })),
    sValidator('json', UpdateAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/account/profile',
    sValidator('header', type({ 'accept-language?': 'string', 'x-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/account/qrCode',
    sValidator('header', type({ 'accept-language?': 'string', 'x-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/account/token',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', ValidateTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/authPassword',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', JwtRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/authWithMobile',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', AuthMobileOTPRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/authWithMobileToken',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', AuthWithMobileTxnAndUserDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/auth/cert', sValidator('header', type({ 'accept-language?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/auth/confirmWithAadhaarBio',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', AuthAccountAadhaarBioRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/confirmWithAadhaarOtp',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', AuthAccountAadhaarOTPRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/confirmWithDemographics',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', AuthAccountWithDemographicsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/confirmWithMobileOTP',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', AuthAccountMobileOTPRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/confirmWithPassword',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', AuthWithPasswordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/init',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', AuthInitRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/resendAuthOTP',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', ResendOTPRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/forgot/healthId/aadhaar',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', AuthAccountAadhaarOTPRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/forgot/healthId/aadhaar/generateOtp',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', AadharOtpGenerateRequestPayLoadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/forgot/healthId/mobile',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', RetriveHealthIdMobilePayLoadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/forgot/healthId/mobile/generateOtp',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', GenerateMobileOTPRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ha/lgd/districts',
    sValidator('query', type({ stateCode: 'string' })),
    sValidator('header', type({ 'accept-language?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/ha/lgd/states', sValidator('header', type({ 'accept-language?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/ha/tags',
    sValidator('header', type({ 'accept-language?': 'string', 'x-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ha/tags',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', TagRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/ha/tags', sValidator('header', type({ 'accept-language?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/health/facility/authenticate',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', HealthFacilityAuthenticationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/health/facility/change/password',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', HealthFacilityChangedPasswordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/health/facility/createHealthIdWithPreVerified',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', CreateAccountWithPreVerifiedAadhaarSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/health/facility/generate/password',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', HealthFacilityPasswordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/health/facility/generateOtp',
    sValidator('header', type({ 'accept-language?': 'string', 'x-token': 'string' })),
    sValidator('json', AadharOtpGenerateRequestPayLoadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/health/facility/getSvgCard',
    sValidator(
      'header',
      type({ 'accept-language?': 'string', 'health-id': 'string', 'x-token': 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/health/facility/reset/password',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', HealthFacilityPasswordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/aadhaar/generateOtp',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', AadharOtpGenerateRequestPayLoadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/aadhaar/verifyAadharOtp',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', CreateHealthIdOptRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/aadhaar/verifyBio',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', CreateHidBiometricRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/createHealthId/demo/auth',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', CreateHIdDemoAuthRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/delink',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', HidBenefitDelinkRequestPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/link',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', HidBenefitLinkedRequestPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/mobile/createHealthId',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', CreateHidMobileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/mobile/generateOtp',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', GenerateMobileOTPRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/notify/benefit',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', CreateHidNotifyBenefitRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/search/aadhaar',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', AadharNumberRequestPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/search/healthIdNumber',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', HidBenefitNameSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/update/mobile',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', HidUpdateMobiletRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/update/profile',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', HidUpdateAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/update/status',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', HidStatusRequestPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/aadhaar/createHealthIdWithAadhaarOtp',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', CreateAccountWithAadhaarOtpSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/aadhaar/createHealthIdWithPreVerified',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', CreateAccountWithPreVerifiedAadhaarSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/aadhaar/generateMobileOTP',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', GenerateMobileOTPForTxnRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/aadhaar/generateOtp',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', AadharOtpGenerateRequestPayLoadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/aadhaar/resendAadhaarOtp',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', ResendOTPRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/aadhaar/search/aadhar',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', AadharNumberRequestPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/aadhaar/verifyBio',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', VerifyAadhaarWithBioSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/aadhaar/verifyMobileOTP',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', VerifyMobileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/aadhaar/verifyOTP',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', VerifyAadhaarOtpSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/mobile/createHealthId',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', CreateAccountByVerifiedMobileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/mobile/generateOtp',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', GenerateMobileOTPRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/mobile/resendOtp',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', ResendOTPRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/mobile/verifyOtp',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', VerifyMobileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/search/existsByHealthId',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', SearchByHealthIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/search/searchByHealthId',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', SearchByHealthIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/search/searchByMobile',
    sValidator('header', type({ 'accept-language?': 'string' })),
    sValidator('json', SearchByMobileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
