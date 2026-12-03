import { Elysia, t } from 'elysia'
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
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    AadharNumberRequestPayload: AadharNumberRequestPayloadSchema,
    AadharOtpGenerateRequestPayLoad: AadharOtpGenerateRequestPayLoadSchema,
    AuthAccountAadhaarBioRequest: AuthAccountAadhaarBioRequestSchema,
    AuthAccountAadhaarOTPRequest: AuthAccountAadhaarOTPRequestSchema,
    AuthAccountMobileOTPRequest: AuthAccountMobileOTPRequestSchema,
    AuthAccountWithDemographicsRequest: AuthAccountWithDemographicsRequestSchema,
    AuthInitRequest: AuthInitRequestSchema,
    AuthMobileOTPRequest: AuthMobileOTPRequestSchema,
    AuthWithMobileTxnAndUserData: AuthWithMobileTxnAndUserDataSchema,
    AuthWithPasswordRequest: AuthWithPasswordRequestSchema,
    CreateAccountByVerifiedMobileRequest: CreateAccountByVerifiedMobileRequestSchema,
    CreateAccountWithAadhaarOtp: CreateAccountWithAadhaarOtpSchema,
    CreateAccountWithPreVerifiedAadhaar: CreateAccountWithPreVerifiedAadhaarSchema,
    CreateHIdDemoAuthRequest: CreateHIdDemoAuthRequestSchema,
    CreateHealthIdOptRequest: CreateHealthIdOptRequestSchema,
    CreateHidBiometricRequest: CreateHidBiometricRequestSchema,
    CreateHidMobileRequest: CreateHidMobileRequestSchema,
    CreateHidNotifyBenefitRequest: CreateHidNotifyBenefitRequestSchema,
    GenerateMobileOTPForTxnRequest: GenerateMobileOTPForTxnRequestSchema,
    GenerateMobileOTPRequest: GenerateMobileOTPRequestSchema,
    HealthFacilityAuthenticationRequest: HealthFacilityAuthenticationRequestSchema,
    HealthFacilityChangedPasswordRequest: HealthFacilityChangedPasswordRequestSchema,
    HealthFacilityPasswordRequest: HealthFacilityPasswordRequestSchema,
    HidBenefitDelinkRequestPayload: HidBenefitDelinkRequestPayloadSchema,
    HidBenefitLinkedRequestPayload: HidBenefitLinkedRequestPayloadSchema,
    HidBenefitNameSearchRequest: HidBenefitNameSearchRequestSchema,
    HidChangePasswordRequestPayload: HidChangePasswordRequestPayloadSchema,
    HidOtpRequestPaylaod: HidOtpRequestPaylaodSchema,
    HidStatusRequestPayload: HidStatusRequestPayloadSchema,
    HidUpdateAccountRequest: HidUpdateAccountRequestSchema,
    HidUpdateMobiletRequest: HidUpdateMobiletRequestSchema,
    JwtRequest: JwtRequestSchema,
    ResendOTPRequest: ResendOTPRequestSchema,
    RetriveHealthIdMobilePayLoad: RetriveHealthIdMobilePayLoadSchema,
    SearchByHealthIdRequest: SearchByHealthIdRequestSchema,
    SearchByMobileRequest: SearchByMobileRequestSchema,
    TagRequest: TagRequestSchema,
    UpdateAccountRequest: UpdateAccountRequestSchema,
    ValidateTokenRequest: ValidateTokenRequestSchema,
    VerifyAadhaarOtp: VerifyAadhaarOtpSchema,
    VerifyAadhaarWithBio: VerifyAadhaarWithBioSchema,
    VerifyMobileRequest: VerifyMobileRequestSchema,
  })
  .post('/v1/account/aadhaar/generateOTP', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.generatereKycAadharOTPUsingPOSTHeaders,
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Profile'],
      summary: 'Generate Aadhaar OTP on registrered for link account with aadhar number',
      description: 'Generate Aadhaar OTP on registrered for link account with aadhar number',
      operationId: 'generatereKycAadharOTPUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/account/aadhaar/verifyOTP', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.verifyAadharOTPOnlyUsingPOST_1Headers,
    body: 'VerifyAadhaarOtp',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Profile'],
      summary: 'Verify Aadhaar OTP to complete KYC/re-KYC verification.',
      description: 'Verify Aadhaar OTP to complete KYC/re-KYC verification',
      operationId: 'verifyAadharOTPOnlyUsingPOST_1',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .get('/v1/account/benefits', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.getBenefitsUsingGETHeaders,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Profile'],
      summary: 'Get List of Benefits associated with HealthID.',
      operationId: 'getBenefitsUsingGET',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/account/change/passwd/byAadhaar', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.changePasswordViaAadharUsingPOSTHeaders,
    body: 'HidOtpRequestPaylaod',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Profile'],
      summary: 'Change password via Aadhar for heath id.',
      description: 'Change password via Aadhar for heath id.',
      operationId: 'changePasswordViaAadharUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/account/change/passwd/byMobile', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.changePasswordViaMobileUsingPOSTHeaders,
    body: 'HidOtpRequestPaylaod',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Profile'],
      summary: 'Change password via mobile for heath id.',
      description: 'Change password via mobile for heath id.',
      operationId: 'changePasswordViaMobileUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .get('/v1/account/change/passwd/generateAadhaarOTP', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.generateAadharOTPUsingGETHeaders,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Profile'],
      summary: 'Generate Aadhaar OTP on registrered mobile number.',
      description: 'Generate Aadhaar OTP on registrered mobile number.',
      operationId: 'generateAadharOTPUsingGET',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .get('/v1/account/change/passwd/generateMobileOTP', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.generateMobileOTPUsingGETHeaders,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Profile'],
      summary: 'Generate Mobile OTP to start registration.',
      description: 'Generate Mobile OTP to start registration.',
      operationId: 'generateMobileOTPUsingGET',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/account/change/password', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.changePasswordViaUsingPOSTHeaders,
    body: 'HidChangePasswordRequestPayload',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Profile'],
      summary: 'Change password via password for heath id.',
      description: 'Change password via password for heath id.',
      operationId: 'changePasswordViaUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .get('/v1/account/getCard', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.generateCardUsingGETHeaders,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Profile'],
      summary: 'Generate Health ID card in PDF format',
      operationId: 'generateCardUsingGET',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .get('/v1/account/getPngCard', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.generatePngCardUsingGETHeaders,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Profile'],
      summary: 'Generate Health ID card PNG',
      operationId: 'generatePngCardUsingGET',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .get('/v1/account/getSvgCard', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.generateSvgCardUsingGETHeaders,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Profile'],
      summary: 'Generate Health ID card SVG',
      operationId: 'generateSvgCardUsingGET',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .get('/v1/account/profile', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.getAccountInformationUsingGETHeaders,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Profile'],
      summary: 'Get account information.',
      operationId: 'getAccountInformationUsingGET',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/account/profile', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.updateAccountInformationUsingPOSTHeaders,
    body: 'UpdateAccountRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Profile'],
      summary: 'Update account information',
      operationId: 'updateAccountInformationUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .delete('/v1/account/profile', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.deleteAccountUsingDELETEHeaders,
    response: { 200: t.Void(), 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Profile'],
      summary: 'Delete account',
      operationId: 'deleteAccountUsingDELETE',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .get('/v1/account/qrCode', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.getQrCodeUsingGETHeaders,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Profile'],
      summary: 'Get Quick Response code in PNG format for this account.',
      operationId: 'getQrCodeUsingGET',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/account/token', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.validateTokenUsingPOSTHeaders,
    body: 'ValidateTokenRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Profile'],
      summary: 'Validate auth token',
      operationId: 'validateTokenUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/auth/authPassword', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.authenticateWithPasswordUsingPOSTHeaders,
    body: 'JwtRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Authentication'],
      summary: 'Authenticate using Health ID number / Health ID and password',
      operationId: 'authenticateWithPasswordUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/auth/authWithMobile', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.authenticateUserUsingPOSTHeaders,
    body: 'AuthMobileOTPRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Authentication'],
      summary: 'Authenticate request to generate Mobile OTP using Health ID number / Health ID',
      operationId: 'authenticateUserUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/auth/authWithMobileToken', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.authWithMobileTokenUsingPOSTHeaders,
    body: 'AuthWithMobileTxnAndUserData',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Authentication'],
      summary: 'Authenticate using verified Mobile Number and user data',
      operationId: 'authWithMobileTokenUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .get('/v1/auth/cert', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.certUsingGETHeaders,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Authentication'],
      summary: 'Auth token public key.',
      operationId: 'certUsingGET',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/auth/confirmWithAadhaarBio', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.confirmWithAadhaarBioUsingPOSTHeaders,
    body: 'AuthAccountAadhaarBioRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Authentication'],
      summary: 'Authentication with Aadhaar Biometric based auth transaction.',
      operationId: 'confirmWithAadhaarBioUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/auth/confirmWithAadhaarOtp', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.confirmWithAadhaarOtpUsingPOSTHeaders,
    body: 'AuthAccountAadhaarOTPRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Authentication'],
      summary: 'Authentication with Aadhaar OTP based auth transaction.',
      operationId: 'confirmWithAadhaarOtpUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/auth/confirmWithDemographics', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.confirmWithDemographicsUsingPOSTHeaders,
    body: 'AuthAccountWithDemographicsRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Authentication'],
      summary: 'Authenticate using demographic data of user.',
      operationId: 'confirmWithDemographicsUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/auth/confirmWithMobileOTP', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.confirmWithMobileUsingPOSTHeaders,
    body: 'AuthAccountMobileOTPRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Authentication'],
      summary: 'Authentication with Mobile OTP based auth transaction.',
      operationId: 'confirmWithMobileUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/auth/confirmWithPassword', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.authAccountPasswordRequestUsingPOSTHeaders,
    body: 'AuthWithPasswordRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Authentication'],
      summary: 'Authentication with PASSWORD based auth transaction.',
      operationId: 'authAccountPasswordRequestUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/auth/init', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.initiateAuthUsingPOSTHeaders,
    body: 'AuthInitRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Authentication'],
      summary: 'Initiate authentication process for given Health ID',
      operationId: 'initiateAuthUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/auth/resendAuthOTP', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.resendAuthMobileOTPUsingPOSTHeaders,
    body: 'ResendOTPRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Authentication'],
      summary: 'Resend Aadhaar/Mobile OTP for Authentication Transaction.',
      operationId: 'resendAuthMobileOTPUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/forgot/healthId/aadhaar', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.retrievalHealthIdByAadharUsingPOSTHeaders,
    body: 'AuthAccountAadhaarOTPRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Forgot health id/number'],
      summary: 'Verify aadhar OTP sent as part of forgetHealth id.',
      description: 'Verify aadhar OTP sent as part of forgetHealth id.',
      operationId: 'retrievalHealthIdByAadharUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/forgot/healthId/aadhaar/generateOtp', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.generateAadharOTPUsingPOST_1Headers,
    body: 'AadharOtpGenerateRequestPayLoad',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Forgot health id/number'],
      summary: 'Generate Aadhaar OTP on registrered mobile number',
      description: 'Generate Aadhaar OTP on registrered mobile number',
      operationId: 'generateAadharOTPUsingPOST_1',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/forgot/healthId/mobile', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.retrievalHealthIdByMobileUsingPOSTHeaders,
    body: 'RetriveHealthIdMobilePayLoad',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Forgot health id/number'],
      summary: 'Verify Mobile OTP sent as  part of forgetHealth id.',
      description: 'Verify Mobile OTP sent as  part of forgetHealth id.',
      operationId: 'retrievalHealthIdByMobileUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/forgot/healthId/mobile/generateOtp', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.generateMobileOTPUsingPOSTHeaders,
    body: 'GenerateMobileOTPRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Forgot health id/number'],
      summary: 'Generate Mobile OTP to start registration',
      description: 'Generate Mobile OTP to start registration transaction.',
      operationId: 'generateMobileOTPUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .get('/v1/ha/lgd/districts', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V1Model.getDistrictsInStateUsingGETQuery,
    headers: V1Model.getDistrictsInStateUsingGETHeaders,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Utility'],
      summary: 'Get a list of districts in a given  State as per LGD.',
      operationId: 'getDistrictsInStateUsingGET',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .get('/v1/ha/lgd/states', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.getStatesUsingGETHeaders,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Utility'],
      summary: 'Get a list of states as per LGD.',
      operationId: 'getStatesUsingGET',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .get('/v1/ha/tags', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.getTagsUsingGETHeaders,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Tags'],
      summary: 'Get list of Tags against HealthID.',
      operationId: 'getTagsUsingGET',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/ha/tags', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.addTagUsingPOSTHeaders,
    body: 'TagRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Tags'],
      summary: 'Add tag against HealthId.',
      operationId: 'addTagUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .delete('/v1/ha/tags', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.deleteTagUsingDELETEHeaders,
    response: { 200: t.Void(), 204: t.Void(), 401: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Tags'],
      summary: 'Delete tag against HealthId.',
      operationId: 'deleteTagUsingDELETE',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/health/facility/authenticate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.authenticateHealthFacilityUsingPOSTHeaders,
    body: 'HealthFacilityAuthenticationRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Health Facility'],
      summary: 'Generate token for heath facility id.',
      description: 'Generate token for heath facility id.',
      operationId: 'authenticateHealthFacilityUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/health/facility/change/password', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.changePasswordUsingPOSTHeaders,
    body: 'HealthFacilityChangedPasswordRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Health Facility'],
      summary: 'Change password for heath facility id.',
      description: 'Change password for heath facility id.',
      operationId: 'changePasswordUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/health/facility/createHealthIdWithPreVerified', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.createAadhaarAccountUsingPOST_1Headers,
    body: 'CreateAccountWithPreVerifiedAadhaar',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Health Facility'],
      summary: 'Generate Health ID card SVG',
      operationId: 'createAadhaarAccountUsingPOST_1',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/health/facility/generate/password', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.generatePasswordUsingPOSTHeaders,
    body: 'HealthFacilityPasswordRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Health Facility'],
      summary: 'Generates password for heath facility id.',
      description: 'Generates password for heath facility id.',
      operationId: 'generatePasswordUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/health/facility/generateOtp', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.generateFacilityOTPUsingPOSTHeaders,
    body: 'AadharOtpGenerateRequestPayLoad',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Health Facility'],
      summary: 'Generate health hacility OTP on registrered mobile number',
      description: 'Generate health facility OTP on registrered mobile number',
      operationId: 'generateFacilityOTPUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .get('/v1/health/facility/getSvgCard', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V1Model.generateSvgCardUsingGET_1Headers,
    response: { 200: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Health Facility'],
      summary: 'generateSvgCard',
      operationId: 'generateSvgCardUsingGET_1',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/health/facility/reset/password', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.resetPasswordUsingPOSTHeaders,
    body: 'HealthFacilityPasswordRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Health Facility'],
      summary: 'Reset password for heath facility id.',
      description: 'Reset password for heath facility id.',
      operationId: 'resetPasswordUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/hid/benefit/aadhaar/generateOtp', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.generateAadharOTPUsingPOST_2Headers,
    body: 'AadharOtpGenerateRequestPayLoad',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Integrated Programs'],
      summary: 'Generate Aadhaar OTP on registrered mobile number',
      description: 'Generate Aadhaar OTP on registrered mobile number',
      operationId: 'generateAadharOTPUsingPOST_2',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/hid/benefit/aadhaar/verifyAadharOtp', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.verifyAadharOtpUsingPOSTHeaders,
    body: 'CreateHealthIdOptRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Integrated Programs'],
      summary: 'Create health id using Aadhaar Number Otp.',
      description: 'Create health id using Aadhaar number opt',
      operationId: 'verifyAadharOtpUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/hid/benefit/aadhaar/verifyBio', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.verifyBioUsingPOSTHeaders,
    body: 'CreateHidBiometricRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Integrated Programs'],
      summary: 'Create health id using Biometric Authentication.',
      description: 'Create health id using Biometric Authentication.',
      operationId: 'verifyBioUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/hid/benefit/createHealthId/demo/auth', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.createHealthIdByDemoAuthUsingPOSTHeaders,
    body: 'CreateHIdDemoAuthRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Integrated Programs'],
      summary: 'Create health id using Aadhaar Demo Auth.',
      description: 'Create health id using Aadhaar Demo Auth.',
      operationId: 'createHealthIdByDemoAuthUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/hid/benefit/delink', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.delinkHidBenefitUsingPOSTHeaders,
    body: 'HidBenefitDelinkRequestPayload',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Integrated Programs'],
      summary: 'De-Linked with hid.',
      description: 'De-Linked with hid.',
      operationId: 'delinkHidBenefitUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/hid/benefit/link', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.linkHidBenefitUsingPOSTHeaders,
    body: 'HidBenefitLinkedRequestPayload',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Integrated Programs'],
      summary: 'Linked with hid.',
      description: 'Linked with hid.',
      operationId: 'linkHidBenefitUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/hid/benefit/mobile/createHealthId', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.createHealthIdByMobileUsingPOSTHeaders,
    body: 'CreateHidMobileRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Integrated Programs'],
      summary: 'Create health id using mobile Authentication.',
      description: 'Create health id using mobile Authentication.',
      operationId: 'createHealthIdByMobileUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/hid/benefit/mobile/generateOtp', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.generateMobileOtpUsingPOSTHeaders,
    body: 'GenerateMobileOTPRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Integrated Programs'],
      summary: 'Generate mobile OTP on registrered mobile number',
      description: 'Generate mobile OTP on registrered mobile number',
      operationId: 'generateMobileOtpUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/hid/benefit/notify/benefit', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.notifyBenefitUsingPOSTHeaders,
    body: 'CreateHidNotifyBenefitRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Integrated Programs'],
      summary: 'Create health id using notify Benefit.',
      description: 'Create health id using notify Benefit.',
      operationId: 'notifyBenefitUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/hid/benefit/search/aadhaar', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.findByAadharUsingPOSTHeaders,
    body: 'AadharNumberRequestPayload',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Integrated Programs'],
      summary: 'Search health id number using aadhar or aadhar token.',
      description: 'Search health id number using aadhar or aadhar token.',
      operationId: 'findByAadharUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/hid/benefit/search/healthIdNumber', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.findByHealthIdUsingPOSTHeaders,
    body: 'HidBenefitNameSearchRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Integrated Programs'],
      summary: 'Search benefit using health id number.',
      description: 'Search benefit using health id number',
      operationId: 'findByHealthIdUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/hid/benefit/update/mobile', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.updateMobileInformationUsingPOSTHeaders,
    body: 'HidUpdateMobiletRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Integrated Programs'],
      summary: 'Update mobile number for account.',
      operationId: 'updateMobileInformationUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/hid/benefit/update/profile', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.updateAccountInformationUsingPOST_1Headers,
    body: 'HidUpdateAccountRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Integrated Programs'],
      summary: 'Update account information',
      operationId: 'updateAccountInformationUsingPOST_1',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/hid/benefit/update/status', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.updateStatusUsingPOSTHeaders,
    body: 'HidStatusRequestPayload',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Integrated Programs'],
      summary: 'Update health id status .',
      description: 'Update health id status.',
      operationId: 'updateStatusUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/registration/aadhaar/createHealthIdWithAadhaarOtp', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.verifyAadharOTPUsingPOSTHeaders,
    body: 'CreateAccountWithAadhaarOtp',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Registration with Aadhaar'],
      summary: 'Verify Aadhaar OTP on registrered mobile number to create Health ID.',
      description: 'Verify Aadhar OTP received on registrered mobile number',
      operationId: 'verifyAadharOTPUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/registration/aadhaar/createHealthIdWithPreVerified', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.createAadhaarAccountUsingPOSTHeaders,
    body: 'CreateAccountWithPreVerifiedAadhaar',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Registration with Aadhaar'],
      summary: 'Create Health ID using pre-verified Aadhaar & Mobile.',
      description: 'Create Health ID using pre-verified Aadhaar & Mobile.',
      operationId: 'createAadhaarAccountUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/registration/aadhaar/generateMobileOTP', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.generateMobileOTPForTxnUsingPOSTHeaders,
    body: 'GenerateMobileOTPForTxnRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Registration with Aadhaar'],
      summary: 'Generate Mobile OTP for verification.',
      description: 'Generate Mobile OTP to verify mobile number.',
      operationId: 'generateMobileOTPForTxnUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/registration/aadhaar/generateOtp', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.generateAadharOTPUsingPOSTHeaders,
    body: 'AadharOtpGenerateRequestPayLoad',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Registration with Aadhaar'],
      summary: 'Generate Aadhaar OTP on registrered mobile number',
      description: 'Generate Aadhaar OTP on registrered mobile number',
      operationId: 'generateAadharOTPUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/registration/aadhaar/resendAadhaarOtp', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.resendAadharOTPUsingPOSTHeaders,
    body: 'ResendOTPRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Registration with Aadhaar'],
      summary: 'Resend Aadhaar OTP on registrered mobile number to create Health ID.',
      description: 'Resend Aadhar OTP on registrered mobile number',
      operationId: 'resendAadharOTPUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/registration/aadhaar/search/aadhar', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.getHealthIdNumbersByAadharUsingPOSTHeaders,
    body: 'AadharNumberRequestPayload',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Registration with Aadhaar'],
      summary: 'Search health id number using aadhar.',
      description: 'Search health id number using aadhar.',
      operationId: 'getHealthIdNumbersByAadharUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/registration/aadhaar/verifyBio', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.verifyAadharBioUsingPOSTHeaders,
    body: 'VerifyAadhaarWithBio',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Registration with Aadhaar'],
      summary: 'Verify Aadhaar using biometrics.',
      description: 'Verify Aadhaar using biometrics',
      operationId: 'verifyAadharBioUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/registration/aadhaar/verifyMobileOTP', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.verifyMobileOTPForTxnUsingPOSTHeaders,
    body: 'VerifyMobileRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Registration with Aadhaar'],
      summary: 'Verify Mobile OTP in an existing transaction.',
      description: 'Verify Mobile OTP in an existing transaction.',
      operationId: 'verifyMobileOTPForTxnUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/registration/aadhaar/verifyOTP', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.verifyAadharOTPOnlyUsingPOSTHeaders,
    body: 'VerifyAadhaarOtp',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Registration with Aadhaar'],
      summary: 'Verify Aadhaar OTP and continue for mobile verification.',
      description: 'Verify Aadhaar OTP received on registrered mobile number',
      operationId: 'verifyAadharOTPOnlyUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/registration/mobile/createHealthId', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.verifyUserViaMobileUsingPOSTHeaders,
    body: 'CreateAccountByVerifiedMobileRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Registration with mobile number'],
      summary: 'Create Health ID with verified mobile token',
      operationId: 'verifyUserViaMobileUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/registration/mobile/generateOtp', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.generateMobileOTPUsingPOST_1Headers,
    body: 'GenerateMobileOTPRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Registration with mobile number'],
      summary: 'Generate Mobile OTP to start registration',
      description: 'Generate Mobile OTP to start registration transaction.',
      operationId: 'generateMobileOTPUsingPOST_1',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/registration/mobile/resendOtp', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.resentOtpUsingPOSTHeaders,
    body: 'ResendOTPRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Registration with mobile number'],
      summary: 'Resend Mobile OTP for Health ID registration',
      description:
        'Resend Mobile OTP in an existing transaction in case previous OTP is not received.',
      operationId: 'resentOtpUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/registration/mobile/verifyOtp', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.verifyMobileOTPUsingPOSTHeaders,
    body: 'VerifyMobileRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Registration with mobile number'],
      summary: 'Verify Mobile OTP sent as part of registration transaction.',
      description: 'Verify Mobile OTP in current registration transaction.',
      operationId: 'verifyMobileOTPUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/search/existsByHealthId', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.searchUserByUseridUsingPOSTHeaders,
    body: 'SearchByHealthIdRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Search'],
      summary: 'Search a user by Health IDs.',
      operationId: 'searchUserByUseridUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/search/searchByHealthId', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.searchUserByAccountUsingPOSTHeaders,
    body: 'SearchByHealthIdRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Search'],
      summary: 'Search a user by Health ID Number.',
      operationId: 'searchUserByAccountUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
  .post('/v1/search/searchByMobile', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V1Model.searchUserByMobileUsingPOSTHeaders,
    body: 'SearchByMobileRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Search'],
      summary: 'Search users with a mobile number.',
      operationId: 'searchUserByMobileUsingPOST',
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
    },
  })
