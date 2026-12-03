import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator(
      'header',
      v.object({ 'accept-language': v.optional(v.string(), 'en-US'), 'x-token': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/account/aadhaar/verifyOTP',
    sValidator(
      'header',
      v.object({ 'accept-language': v.optional(v.string(), 'en-US'), 'x-token': v.string() }),
    ),
    sValidator('json', VerifyAadhaarOtpSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/account/benefits',
    sValidator(
      'header',
      v.object({ 'accept-language': v.optional(v.string(), 'en-US'), 'x-token': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/account/change/passwd/byAadhaar',
    sValidator(
      'header',
      v.object({ 'accept-language': v.optional(v.string(), 'en-US'), 'x-token': v.string() }),
    ),
    sValidator('json', HidOtpRequestPaylaodSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/account/change/passwd/byMobile',
    sValidator(
      'header',
      v.object({ 'accept-language': v.optional(v.string(), 'en-US'), 'x-token': v.string() }),
    ),
    sValidator('json', HidOtpRequestPaylaodSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/account/change/passwd/generateAadhaarOTP',
    sValidator(
      'header',
      v.object({ 'accept-language': v.optional(v.string(), 'en-US'), 'x-token': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/account/change/passwd/generateMobileOTP',
    sValidator(
      'header',
      v.object({ 'accept-language': v.optional(v.string(), 'en-US'), 'x-token': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/account/change/password',
    sValidator(
      'header',
      v.object({ 'accept-language': v.optional(v.string(), 'en-US'), 'x-token': v.string() }),
    ),
    sValidator('json', HidChangePasswordRequestPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/account/getCard',
    sValidator(
      'header',
      v.object({ 'accept-language': v.optional(v.string(), 'en-US'), 'x-token': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/account/getPngCard',
    sValidator(
      'header',
      v.object({ 'accept-language': v.optional(v.string(), 'en-US'), 'x-token': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/account/getSvgCard',
    sValidator(
      'header',
      v.object({ 'accept-language': v.optional(v.string(), 'en-US'), 'x-token': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/account/profile',
    sValidator(
      'header',
      v.object({ 'accept-language': v.optional(v.string(), 'en-US'), 'x-token': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/account/profile',
    sValidator(
      'header',
      v.object({ 'accept-language': v.optional(v.string(), 'en-US'), 'x-token': v.string() }),
    ),
    sValidator('json', UpdateAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/account/profile',
    sValidator(
      'header',
      v.object({ 'accept-language': v.optional(v.string(), 'en-US'), 'x-token': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/account/qrCode',
    sValidator(
      'header',
      v.object({ 'accept-language': v.optional(v.string(), 'en-US'), 'x-token': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/account/token',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', ValidateTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/authPassword',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', JwtRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/authWithMobile',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', AuthMobileOTPRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/authWithMobileToken',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', AuthWithMobileTxnAndUserDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/auth/cert',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/confirmWithAadhaarBio',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', AuthAccountAadhaarBioRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/confirmWithAadhaarOtp',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', AuthAccountAadhaarOTPRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/confirmWithDemographics',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', AuthAccountWithDemographicsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/confirmWithMobileOTP',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', AuthAccountMobileOTPRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/confirmWithPassword',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', AuthWithPasswordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/init',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', AuthInitRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/resendAuthOTP',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', ResendOTPRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/forgot/healthId/aadhaar',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', AuthAccountAadhaarOTPRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/forgot/healthId/aadhaar/generateOtp',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', AadharOtpGenerateRequestPayLoadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/forgot/healthId/mobile',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', RetriveHealthIdMobilePayLoadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/forgot/healthId/mobile/generateOtp',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', GenerateMobileOTPRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ha/lgd/districts',
    sValidator('query', v.object({ stateCode: v.string() })),
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ha/lgd/states',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ha/tags',
    sValidator(
      'header',
      v.object({ 'accept-language': v.optional(v.string(), 'en-US'), 'x-token': v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ha/tags',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', TagRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/ha/tags',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/health/facility/authenticate',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', HealthFacilityAuthenticationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/health/facility/change/password',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', HealthFacilityChangedPasswordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/health/facility/createHealthIdWithPreVerified',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', CreateAccountWithPreVerifiedAadhaarSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/health/facility/generate/password',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', HealthFacilityPasswordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/health/facility/generateOtp',
    sValidator(
      'header',
      v.object({ 'accept-language': v.optional(v.string(), 'en-US'), 'x-token': v.string() }),
    ),
    sValidator('json', AadharOtpGenerateRequestPayLoadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/health/facility/getSvgCard',
    sValidator(
      'header',
      v.object({
        'accept-language': v.optional(v.string(), 'en-US'),
        'health-id': v.string(),
        'x-token': v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/health/facility/reset/password',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', HealthFacilityPasswordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/aadhaar/generateOtp',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', AadharOtpGenerateRequestPayLoadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/aadhaar/verifyAadharOtp',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', CreateHealthIdOptRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/aadhaar/verifyBio',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', CreateHidBiometricRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/createHealthId/demo/auth',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', CreateHIdDemoAuthRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/delink',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', HidBenefitDelinkRequestPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/link',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', HidBenefitLinkedRequestPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/mobile/createHealthId',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', CreateHidMobileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/mobile/generateOtp',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', GenerateMobileOTPRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/notify/benefit',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', CreateHidNotifyBenefitRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/search/aadhaar',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', AadharNumberRequestPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/search/healthIdNumber',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', HidBenefitNameSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/update/mobile',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', HidUpdateMobiletRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/update/profile',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', HidUpdateAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/update/status',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', HidStatusRequestPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/aadhaar/createHealthIdWithAadhaarOtp',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', CreateAccountWithAadhaarOtpSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/aadhaar/createHealthIdWithPreVerified',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', CreateAccountWithPreVerifiedAadhaarSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/aadhaar/generateMobileOTP',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', GenerateMobileOTPForTxnRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/aadhaar/generateOtp',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', AadharOtpGenerateRequestPayLoadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/aadhaar/resendAadhaarOtp',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', ResendOTPRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/aadhaar/search/aadhar',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', AadharNumberRequestPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/aadhaar/verifyBio',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', VerifyAadhaarWithBioSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/aadhaar/verifyMobileOTP',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', VerifyMobileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/aadhaar/verifyOTP',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', VerifyAadhaarOtpSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/mobile/createHealthId',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', CreateAccountByVerifiedMobileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/mobile/generateOtp',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', GenerateMobileOTPRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/mobile/resendOtp',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', ResendOTPRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/mobile/verifyOtp',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', VerifyMobileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/search/existsByHealthId',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', SearchByHealthIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/search/searchByHealthId',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', SearchByHealthIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/search/searchByMobile',
    sValidator('header', v.object({ 'accept-language': v.optional(v.string(), 'en-US') })),
    sValidator('json', SearchByMobileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
