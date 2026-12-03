import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        'accept-language': z.string().default('en-US').exactOptional(),
        'x-token': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/account/aadhaar/verifyOTP',
    sValidator(
      'header',
      z.object({
        'accept-language': z.string().default('en-US').exactOptional(),
        'x-token': z.string(),
      }),
    ),
    sValidator('json', VerifyAadhaarOtpSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/account/benefits',
    sValidator(
      'header',
      z.object({
        'accept-language': z.string().default('en-US').exactOptional(),
        'x-token': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/account/change/passwd/byAadhaar',
    sValidator(
      'header',
      z.object({
        'accept-language': z.string().default('en-US').exactOptional(),
        'x-token': z.string(),
      }),
    ),
    sValidator('json', HidOtpRequestPaylaodSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/account/change/passwd/byMobile',
    sValidator(
      'header',
      z.object({
        'accept-language': z.string().default('en-US').exactOptional(),
        'x-token': z.string(),
      }),
    ),
    sValidator('json', HidOtpRequestPaylaodSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/account/change/passwd/generateAadhaarOTP',
    sValidator(
      'header',
      z.object({
        'accept-language': z.string().default('en-US').exactOptional(),
        'x-token': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/account/change/passwd/generateMobileOTP',
    sValidator(
      'header',
      z.object({
        'accept-language': z.string().default('en-US').exactOptional(),
        'x-token': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/account/change/password',
    sValidator(
      'header',
      z.object({
        'accept-language': z.string().default('en-US').exactOptional(),
        'x-token': z.string(),
      }),
    ),
    sValidator('json', HidChangePasswordRequestPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/account/getCard',
    sValidator(
      'header',
      z.object({
        'accept-language': z.string().default('en-US').exactOptional(),
        'x-token': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/account/getPngCard',
    sValidator(
      'header',
      z.object({
        'accept-language': z.string().default('en-US').exactOptional(),
        'x-token': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/account/getSvgCard',
    sValidator(
      'header',
      z.object({
        'accept-language': z.string().default('en-US').exactOptional(),
        'x-token': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/account/profile',
    sValidator(
      'header',
      z.object({
        'accept-language': z.string().default('en-US').exactOptional(),
        'x-token': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/account/profile',
    sValidator(
      'header',
      z.object({
        'accept-language': z.string().default('en-US').exactOptional(),
        'x-token': z.string(),
      }),
    ),
    sValidator('json', UpdateAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/account/profile',
    sValidator(
      'header',
      z.object({
        'accept-language': z.string().default('en-US').exactOptional(),
        'x-token': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/account/qrCode',
    sValidator(
      'header',
      z.object({
        'accept-language': z.string().default('en-US').exactOptional(),
        'x-token': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/account/token',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', ValidateTokenRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/authPassword',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', JwtRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/authWithMobile',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', AuthMobileOTPRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/authWithMobileToken',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', AuthWithMobileTxnAndUserDataSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/auth/cert',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/confirmWithAadhaarBio',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', AuthAccountAadhaarBioRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/confirmWithAadhaarOtp',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', AuthAccountAadhaarOTPRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/confirmWithDemographics',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', AuthAccountWithDemographicsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/confirmWithMobileOTP',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', AuthAccountMobileOTPRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/confirmWithPassword',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', AuthWithPasswordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/init',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', AuthInitRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/resendAuthOTP',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', ResendOTPRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/forgot/healthId/aadhaar',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', AuthAccountAadhaarOTPRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/forgot/healthId/aadhaar/generateOtp',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', AadharOtpGenerateRequestPayLoadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/forgot/healthId/mobile',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', RetriveHealthIdMobilePayLoadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/forgot/healthId/mobile/generateOtp',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', GenerateMobileOTPRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ha/lgd/districts',
    sValidator('query', z.object({ stateCode: z.string() })),
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ha/lgd/states',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ha/tags',
    sValidator(
      'header',
      z.object({
        'accept-language': z.string().default('en-US').exactOptional(),
        'x-token': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ha/tags',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', TagRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/ha/tags',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/health/facility/authenticate',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', HealthFacilityAuthenticationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/health/facility/change/password',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', HealthFacilityChangedPasswordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/health/facility/createHealthIdWithPreVerified',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', CreateAccountWithPreVerifiedAadhaarSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/health/facility/generate/password',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', HealthFacilityPasswordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/health/facility/generateOtp',
    sValidator(
      'header',
      z.object({
        'accept-language': z.string().default('en-US').exactOptional(),
        'x-token': z.string(),
      }),
    ),
    sValidator('json', AadharOtpGenerateRequestPayLoadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/health/facility/getSvgCard',
    sValidator(
      'header',
      z.object({
        'accept-language': z.string().default('en-US').exactOptional(),
        'health-id': z.string(),
        'x-token': z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/health/facility/reset/password',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', HealthFacilityPasswordRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/aadhaar/generateOtp',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', AadharOtpGenerateRequestPayLoadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/aadhaar/verifyAadharOtp',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', CreateHealthIdOptRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/aadhaar/verifyBio',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', CreateHidBiometricRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/createHealthId/demo/auth',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', CreateHIdDemoAuthRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/delink',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', HidBenefitDelinkRequestPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/link',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', HidBenefitLinkedRequestPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/mobile/createHealthId',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', CreateHidMobileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/mobile/generateOtp',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', GenerateMobileOTPRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/notify/benefit',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', CreateHidNotifyBenefitRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/search/aadhaar',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', AadharNumberRequestPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/search/healthIdNumber',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', HidBenefitNameSearchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/update/mobile',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', HidUpdateMobiletRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/update/profile',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', HidUpdateAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/update/status',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', HidStatusRequestPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/aadhaar/createHealthIdWithAadhaarOtp',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', CreateAccountWithAadhaarOtpSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/aadhaar/createHealthIdWithPreVerified',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', CreateAccountWithPreVerifiedAadhaarSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/aadhaar/generateMobileOTP',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', GenerateMobileOTPForTxnRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/aadhaar/generateOtp',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', AadharOtpGenerateRequestPayLoadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/aadhaar/resendAadhaarOtp',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', ResendOTPRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/aadhaar/search/aadhar',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', AadharNumberRequestPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/aadhaar/verifyBio',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', VerifyAadhaarWithBioSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/aadhaar/verifyMobileOTP',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', VerifyMobileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/aadhaar/verifyOTP',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', VerifyAadhaarOtpSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/mobile/createHealthId',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', CreateAccountByVerifiedMobileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/mobile/generateOtp',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', GenerateMobileOTPRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/mobile/resendOtp',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', ResendOTPRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/mobile/verifyOtp',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', VerifyMobileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/search/existsByHealthId',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', SearchByHealthIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/search/searchByHealthId',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', SearchByHealthIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/search/searchByMobile',
    sValidator(
      'header',
      z.object({ 'accept-language': z.string().default('en-US').exactOptional() }),
    ),
    sValidator('json', SearchByMobileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
