import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(Type.String({ default: 'en-US' })),
        'x-token': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/account/aadhaar/verifyOTP',
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(Type.String({ default: 'en-US' })),
        'x-token': Type.String(),
      }),
    ),
    tbValidator('json', VerifyAadhaarOtpSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/account/benefits',
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(Type.String({ default: 'en-US' })),
        'x-token': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/account/change/passwd/byAadhaar',
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(Type.String({ default: 'en-US' })),
        'x-token': Type.String(),
      }),
    ),
    tbValidator('json', HidOtpRequestPaylaodSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/account/change/passwd/byMobile',
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(Type.String({ default: 'en-US' })),
        'x-token': Type.String(),
      }),
    ),
    tbValidator('json', HidOtpRequestPaylaodSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/account/change/passwd/generateAadhaarOTP',
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(Type.String({ default: 'en-US' })),
        'x-token': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/account/change/passwd/generateMobileOTP',
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(Type.String({ default: 'en-US' })),
        'x-token': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/account/change/password',
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(Type.String({ default: 'en-US' })),
        'x-token': Type.String(),
      }),
    ),
    tbValidator('json', HidChangePasswordRequestPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/account/getCard',
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(Type.String({ default: 'en-US' })),
        'x-token': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/account/getPngCard',
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(Type.String({ default: 'en-US' })),
        'x-token': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/account/getSvgCard',
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(Type.String({ default: 'en-US' })),
        'x-token': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/account/profile',
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(Type.String({ default: 'en-US' })),
        'x-token': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/account/profile',
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(Type.String({ default: 'en-US' })),
        'x-token': Type.String(),
      }),
    ),
    tbValidator('json', UpdateAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/account/profile',
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(Type.String({ default: 'en-US' })),
        'x-token': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/account/qrCode',
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(Type.String({ default: 'en-US' })),
        'x-token': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/account/token',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', ValidateTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/authPassword',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', JwtRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/authWithMobile',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', AuthMobileOTPRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/authWithMobileToken',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', AuthWithMobileTxnAndUserDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/auth/cert',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/confirmWithAadhaarBio',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', AuthAccountAadhaarBioRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/confirmWithAadhaarOtp',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', AuthAccountAadhaarOTPRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/confirmWithDemographics',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', AuthAccountWithDemographicsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/confirmWithMobileOTP',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', AuthAccountMobileOTPRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/confirmWithPassword',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', AuthWithPasswordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/init',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', AuthInitRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/resendAuthOTP',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', ResendOTPRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/forgot/healthId/aadhaar',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', AuthAccountAadhaarOTPRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/forgot/healthId/aadhaar/generateOtp',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', AadharOtpGenerateRequestPayLoadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/forgot/healthId/mobile',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', RetriveHealthIdMobilePayLoadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/forgot/healthId/mobile/generateOtp',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', GenerateMobileOTPRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ha/lgd/districts',
    tbValidator('query', Type.Object({ stateCode: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ha/lgd/states',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ha/tags',
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(Type.String({ default: 'en-US' })),
        'x-token': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ha/tags',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', TagRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/ha/tags',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/health/facility/authenticate',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', HealthFacilityAuthenticationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/health/facility/change/password',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', HealthFacilityChangedPasswordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/health/facility/createHealthIdWithPreVerified',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', CreateAccountWithPreVerifiedAadhaarSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/health/facility/generate/password',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', HealthFacilityPasswordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/health/facility/generateOtp',
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(Type.String({ default: 'en-US' })),
        'x-token': Type.String(),
      }),
    ),
    tbValidator('json', AadharOtpGenerateRequestPayLoadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/health/facility/getSvgCard',
    tbValidator(
      'header',
      Type.Object({
        'accept-language': Type.Optional(Type.String({ default: 'en-US' })),
        'health-id': Type.String(),
        'x-token': Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/health/facility/reset/password',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', HealthFacilityPasswordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/aadhaar/generateOtp',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', AadharOtpGenerateRequestPayLoadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/aadhaar/verifyAadharOtp',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', CreateHealthIdOptRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/aadhaar/verifyBio',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', CreateHidBiometricRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/createHealthId/demo/auth',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', CreateHIdDemoAuthRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/delink',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', HidBenefitDelinkRequestPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/link',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', HidBenefitLinkedRequestPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/mobile/createHealthId',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', CreateHidMobileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/mobile/generateOtp',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', GenerateMobileOTPRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/notify/benefit',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', CreateHidNotifyBenefitRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/search/aadhaar',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', AadharNumberRequestPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/search/healthIdNumber',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', HidBenefitNameSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/update/mobile',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', HidUpdateMobiletRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/update/profile',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', HidUpdateAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/update/status',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', HidStatusRequestPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/aadhaar/createHealthIdWithAadhaarOtp',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', CreateAccountWithAadhaarOtpSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/aadhaar/createHealthIdWithPreVerified',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', CreateAccountWithPreVerifiedAadhaarSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/aadhaar/generateMobileOTP',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', GenerateMobileOTPForTxnRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/aadhaar/generateOtp',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', AadharOtpGenerateRequestPayLoadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/aadhaar/resendAadhaarOtp',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', ResendOTPRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/aadhaar/search/aadhar',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', AadharNumberRequestPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/aadhaar/verifyBio',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', VerifyAadhaarWithBioSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/aadhaar/verifyMobileOTP',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', VerifyMobileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/aadhaar/verifyOTP',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', VerifyAadhaarOtpSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/mobile/createHealthId',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', CreateAccountByVerifiedMobileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/mobile/generateOtp',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', GenerateMobileOTPRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/mobile/resendOtp',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', ResendOTPRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/mobile/verifyOtp',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', VerifyMobileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/search/existsByHealthId',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', SearchByHealthIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/search/searchByHealthId',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', SearchByHealthIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/search/searchByMobile',
    tbValidator(
      'header',
      Type.Object({ 'accept-language': Type.Optional(Type.String({ default: 'en-US' })) }),
    ),
    tbValidator('json', SearchByMobileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
