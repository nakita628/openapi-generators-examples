import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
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
  CreateAccountJwtResponseSchema,
  CreateAccountWithAadhaarOtpSchema,
  CreateAccountWithPreVerifiedAadhaarSchema,
  CreateHIdDemoAuthRequestSchema,
  CreateHealthIdOptRequestSchema,
  CreateHidBiometricRequestSchema,
  CreateHidMobileRequestSchema,
  CreateHidNotifyBenefitRequestSchema,
  DistrictDTOSchema,
  GenerateMobileOTPForTxnRequestSchema,
  GenerateMobileOTPRequestSchema,
  HealthFacilityAuthenticationRequestSchema,
  HealthFacilityChangedPasswordRequestSchema,
  HealthFacilityPasswordRequestSchema,
  HidBenefitDelinkRequestPayloadSchema,
  HidBenefitLinkedRequestPayloadSchema,
  HidBenefitLinkedResponsePayloadSchema,
  HidBenefitNameSearchRequestSchema,
  HidBenefitRequestPayloadSchema,
  HidBenefitSearchResponsePayloadSchema,
  HidChangePasswordRequestPayloadSchema,
  HidOtpRequestPaylaodSchema,
  HidStatusRequestPayloadSchema,
  HidUpdateAccountRequestSchema,
  HidUpdateMobiletRequestSchema,
  JwtRequestSchema,
  JwtResponseSchema,
  MobileVerificationTokenSchema,
  ResendOTPRequestSchema,
  RetrieveHealthIdPayloadResponseSchema,
  RetriveHealthIdMobilePayLoadSchema,
  SearchByHealthIdRequestSchema,
  SearchByMobileRequestSchema,
  SearchResponseSingleSchema,
  StatesDTOSchema,
  TagRequestSchema,
  TxnResponseSchema,
  UpdateAccountRequestSchema,
  UserDTOSchema,
  ValidateTokenRequestSchema,
  VerifyAadhaarOtpSchema,
  VerifyAadhaarWithBioSchema,
  VerifyMobileRequestSchema,
} from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/account/aadhaar/generateOTP',
    describeRoute({
      deprecated: false,
      description: 'Generate Aadhaar OTP on registrered for link account with aadhar number',
      operationId: 'generatereKycAadharOTPUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(TxnResponseSchema)) } },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Generate Aadhaar OTP on registrered for link account with aadhar number',
      tags: ['Profile'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
          'x-token': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/account/aadhaar/verifyOTP',
    describeRoute({
      deprecated: false,
      description: 'Verify Aadhaar OTP to complete KYC/re-KYC verification',
      operationId: 'verifyAadharOTPOnlyUsingPOST_1',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) } },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Verify Aadhaar OTP to complete KYC/re-KYC verification.',
      tags: ['Profile'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
          'x-token': Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(VerifyAadhaarOtpSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/account/benefits',
    describeRoute({
      deprecated: false,
      operationId: 'getBenefitsUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(UserDTOSchema)) } },
          description: 'OK',
        },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Get List of Benefits associated with HealthID.',
      tags: ['Profile'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
          'x-token': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/account/change/passwd/byAadhaar',
    describeRoute({
      deprecated: false,
      description: 'Change password via Aadhar for heath id.',
      operationId: 'changePasswordViaAadharUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Change password via Aadhar for heath id.',
      tags: ['Profile'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
          'x-token': Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(HidOtpRequestPaylaodSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/account/change/passwd/byMobile',
    describeRoute({
      deprecated: false,
      description: 'Change password via mobile for heath id.',
      operationId: 'changePasswordViaMobileUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Change password via mobile for heath id.',
      tags: ['Profile'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
          'x-token': Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(HidOtpRequestPaylaodSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/account/change/passwd/generateAadhaarOTP',
    describeRoute({
      deprecated: false,
      description: 'Generate Aadhaar OTP on registrered mobile number.',
      operationId: 'generateAadharOTPUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Generate Aadhaar OTP on registrered mobile number.',
      tags: ['Profile'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
          'x-token': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/account/change/passwd/generateMobileOTP',
    describeRoute({
      deprecated: false,
      description: 'Generate Mobile OTP to start registration.',
      operationId: 'generateMobileOTPUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Generate Mobile OTP to start registration.',
      tags: ['Profile'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
          'x-token': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/account/change/password',
    describeRoute({
      deprecated: false,
      description: 'Change password via password for heath id.',
      operationId: 'changePasswordViaUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Change password via password for heath id.',
      tags: ['Profile'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
          'x-token': Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(HidChangePasswordRequestPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/account/getCard',
    describeRoute({
      deprecated: false,
      operationId: 'generateCardUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(UserDTOSchema)) } },
          description: 'OK',
        },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Generate Health ID card in PDF format',
      tags: ['Profile'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
          'x-token': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/account/getPngCard',
    describeRoute({
      deprecated: false,
      operationId: 'generatePngCardUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(UserDTOSchema)) } },
          description: 'OK',
        },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Generate Health ID card PNG',
      tags: ['Profile'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
          'x-token': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/account/getSvgCard',
    describeRoute({
      deprecated: false,
      operationId: 'generateSvgCardUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(UserDTOSchema)) } },
          description: 'OK',
        },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Generate Health ID card SVG',
      tags: ['Profile'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
          'x-token': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/account/profile',
    describeRoute({
      deprecated: false,
      operationId: 'getAccountInformationUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(UserDTOSchema)) } },
          description: 'OK',
        },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Get account information.',
      tags: ['Profile'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
          'x-token': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/account/profile',
    describeRoute({
      deprecated: false,
      operationId: 'updateAccountInformationUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(UserDTOSchema)) } },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Update account information',
      tags: ['Profile'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
          'x-token': Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateAccountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/account/profile',
    describeRoute({
      deprecated: false,
      operationId: 'deleteAccountUsingDELETE',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) } },
          description: 'OK',
        },
        '204': { content: {}, description: 'No Content' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Delete account',
      tags: ['Profile'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
          'x-token': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/account/qrCode',
    describeRoute({
      deprecated: false,
      operationId: 'getQrCodeUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'image/png': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description: 'OK',
        },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Get Quick Response code in PNG format for this account.',
      tags: ['Profile'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
          'x-token': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/account/token',
    describeRoute({
      deprecated: false,
      operationId: 'validateTokenUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) } },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Validate auth token',
      tags: ['Profile'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ValidateTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/authPassword',
    describeRoute({
      deprecated: false,
      operationId: 'authenticateWithPasswordUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(JwtResponseSchema)) } },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Authenticate using Health ID number / Health ID and password',
      tags: ['Authentication'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(JwtRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/authWithMobile',
    describeRoute({
      deprecated: false,
      operationId: 'authenticateUserUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(TxnResponseSchema)) } },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Authenticate request to generate Mobile OTP using Health ID number / Health ID',
      tags: ['Authentication'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AuthMobileOTPRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/authWithMobileToken',
    describeRoute({
      deprecated: false,
      operationId: 'authWithMobileTokenUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(JwtResponseSchema)) } },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Authenticate using verified Mobile Number and user data',
      tags: ['Authentication'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AuthWithMobileTxnAndUserDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/auth/cert',
    describeRoute({
      deprecated: false,
      operationId: 'certUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Auth token public key.',
      tags: ['Authentication'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/confirmWithAadhaarBio',
    describeRoute({
      deprecated: false,
      operationId: 'confirmWithAadhaarBioUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(JwtResponseSchema)) } },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Authentication with Aadhaar Biometric based auth transaction.',
      tags: ['Authentication'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AuthAccountAadhaarBioRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/confirmWithAadhaarOtp',
    describeRoute({
      deprecated: false,
      operationId: 'confirmWithAadhaarOtpUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(JwtResponseSchema)) } },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Authentication with Aadhaar OTP based auth transaction.',
      tags: ['Authentication'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AuthAccountAadhaarOTPRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/confirmWithDemographics',
    describeRoute({
      deprecated: false,
      operationId: 'confirmWithDemographicsUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Authenticate using demographic data of user.',
      tags: ['Authentication'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AuthAccountWithDemographicsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/confirmWithMobileOTP',
    describeRoute({
      deprecated: false,
      operationId: 'confirmWithMobileUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(JwtResponseSchema)) } },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Authentication with Mobile OTP based auth transaction.',
      tags: ['Authentication'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AuthAccountMobileOTPRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/confirmWithPassword',
    describeRoute({
      deprecated: false,
      operationId: 'authAccountPasswordRequestUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(JwtResponseSchema)) } },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Authentication with PASSWORD based auth transaction.',
      tags: ['Authentication'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AuthWithPasswordRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/init',
    describeRoute({
      deprecated: false,
      operationId: 'initiateAuthUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(TxnResponseSchema)) } },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Initiate authentication process for given Health ID',
      tags: ['Authentication'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AuthInitRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/auth/resendAuthOTP',
    describeRoute({
      deprecated: false,
      operationId: 'resendAuthMobileOTPUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) } },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Resend Aadhaar/Mobile OTP for Authentication Transaction.',
      tags: ['Authentication'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ResendOTPRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/forgot/healthId/aadhaar',
    describeRoute({
      deprecated: false,
      description: 'Verify aadhar OTP sent as part of forgetHealth id.',
      operationId: 'retrievalHealthIdByAadharUsingPOST',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(Schema.toStandardSchemaV1(RetrieveHealthIdPayloadResponseSchema)),
            },
          },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Verify aadhar OTP sent as part of forgetHealth id.',
      tags: ['Forgot health id/number'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AuthAccountAadhaarOTPRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/forgot/healthId/aadhaar/generateOtp',
    describeRoute({
      deprecated: false,
      description: 'Generate Aadhaar OTP on registrered mobile number',
      operationId: 'generateAadharOTPUsingPOST_1',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(TxnResponseSchema)) } },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Generate Aadhaar OTP on registrered mobile number',
      tags: ['Forgot health id/number'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AadharOtpGenerateRequestPayLoadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/forgot/healthId/mobile',
    describeRoute({
      deprecated: false,
      description: 'Verify Mobile OTP sent as  part of forgetHealth id.',
      operationId: 'retrievalHealthIdByMobileUsingPOST',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(Schema.toStandardSchemaV1(RetrieveHealthIdPayloadResponseSchema)),
            },
          },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Verify Mobile OTP sent as  part of forgetHealth id.',
      tags: ['Forgot health id/number'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(RetriveHealthIdMobilePayLoadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/forgot/healthId/mobile/generateOtp',
    describeRoute({
      deprecated: false,
      description: 'Generate Mobile OTP to start registration transaction.',
      operationId: 'generateMobileOTPUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(TxnResponseSchema)) } },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Generate Mobile OTP to start registration',
      tags: ['Forgot health id/number'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenerateMobileOTPRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ha/lgd/districts',
    describeRoute({
      deprecated: false,
      operationId: 'getDistrictsInStateUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(DistrictDTOSchema))) },
          },
          description: 'OK',
        },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Get a list of districts in a given  State as per LGD.',
      tags: ['Utility'],
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ stateCode: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ha/lgd/states',
    describeRoute({
      deprecated: false,
      operationId: 'getStatesUsingGET',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(StatesDTOSchema))) },
          },
          description: 'OK',
        },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Get a list of states as per LGD.',
      tags: ['Utility'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ha/tags',
    describeRoute({
      deprecated: false,
      operationId: 'getTagsUsingGET',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) } },
          description: 'OK',
        },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Get list of Tags against HealthID.',
      tags: ['Tags'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
          'x-token': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ha/tags',
    describeRoute({
      deprecated: false,
      operationId: 'addTagUsingPOST',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TagRequestSchema))) },
          },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Add tag against HealthId.',
      tags: ['Tags'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TagRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/ha/tags',
    describeRoute({
      deprecated: false,
      operationId: 'deleteTagUsingDELETE',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(TagRequestSchema))) },
          },
          description: 'OK',
        },
        '204': { content: {}, description: 'No Content' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Delete tag against HealthId.',
      tags: ['Tags'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/health/facility/authenticate',
    describeRoute({
      deprecated: false,
      description: 'Generate token for heath facility id.',
      operationId: 'authenticateHealthFacilityUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Generate token for heath facility id.',
      tags: ['Health Facility'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(HealthFacilityAuthenticationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/health/facility/change/password',
    describeRoute({
      deprecated: false,
      description: 'Change password for heath facility id.',
      operationId: 'changePasswordUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Change password for heath facility id.',
      tags: ['Health Facility'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(HealthFacilityChangedPasswordRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/health/facility/createHealthIdWithPreVerified',
    describeRoute({
      deprecated: false,
      operationId: 'createAadhaarAccountUsingPOST_1',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(CreateAccountJwtResponseSchema)) },
          },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Generate Health ID card SVG',
      tags: ['Health Facility'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateAccountWithPreVerifiedAadhaarSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/health/facility/generate/password',
    describeRoute({
      deprecated: false,
      description: 'Generates password for heath facility id.',
      operationId: 'generatePasswordUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Generates password for heath facility id.',
      tags: ['Health Facility'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(HealthFacilityPasswordRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/health/facility/generateOtp',
    describeRoute({
      deprecated: false,
      description: 'Generate health facility OTP on registrered mobile number',
      operationId: 'generateFacilityOTPUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(TxnResponseSchema)) } },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Generate health hacility OTP on registrered mobile number',
      tags: ['Health Facility'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
          'x-token': Schema.String,
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AadharOtpGenerateRequestPayLoadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/health/facility/getSvgCard',
    describeRoute({
      deprecated: false,
      operationId: 'generateSvgCardUsingGET_1',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'generateSvgCard',
      tags: ['Health Facility'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
          'health-id': Schema.String,
          'x-token': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/health/facility/reset/password',
    describeRoute({
      deprecated: false,
      description: 'Reset password for heath facility id.',
      operationId: 'resetPasswordUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Reset password for heath facility id.',
      tags: ['Health Facility'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(HealthFacilityPasswordRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/aadhaar/generateOtp',
    describeRoute({
      deprecated: false,
      description: 'Generate Aadhaar OTP on registrered mobile number',
      operationId: 'generateAadharOTPUsingPOST_2',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(TxnResponseSchema)) } },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Generate Aadhaar OTP on registrered mobile number',
      tags: ['Integrated Programs'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AadharOtpGenerateRequestPayLoadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/aadhaar/verifyAadharOtp',
    describeRoute({
      deprecated: false,
      description: 'Create health id using Aadhaar number opt',
      operationId: 'verifyAadharOtpUsingPOST',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HidBenefitRequestPayloadSchema)) },
          },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Create health id using Aadhaar Number Otp.',
      tags: ['Integrated Programs'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateHealthIdOptRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/aadhaar/verifyBio',
    describeRoute({
      deprecated: false,
      description: 'Create health id using Biometric Authentication.',
      operationId: 'verifyBioUsingPOST',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HidBenefitRequestPayloadSchema)) },
          },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Create health id using Biometric Authentication.',
      tags: ['Integrated Programs'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateHidBiometricRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/createHealthId/demo/auth',
    describeRoute({
      deprecated: false,
      description: 'Create health id using Aadhaar Demo Auth.',
      operationId: 'createHealthIdByDemoAuthUsingPOST',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HidBenefitRequestPayloadSchema)) },
          },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Create health id using Aadhaar Demo Auth.',
      tags: ['Integrated Programs'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateHIdDemoAuthRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/delink',
    describeRoute({
      deprecated: false,
      description: 'De-Linked with hid.',
      operationId: 'delinkHidBenefitUsingPOST',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(Schema.toStandardSchemaV1(HidBenefitLinkedResponsePayloadSchema)),
            },
          },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'De-Linked with hid.',
      tags: ['Integrated Programs'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(HidBenefitDelinkRequestPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/link',
    describeRoute({
      deprecated: false,
      description: 'Linked with hid.',
      operationId: 'linkHidBenefitUsingPOST',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(Schema.toStandardSchemaV1(HidBenefitLinkedResponsePayloadSchema)),
            },
          },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Linked with hid.',
      tags: ['Integrated Programs'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(HidBenefitLinkedRequestPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/mobile/createHealthId',
    describeRoute({
      deprecated: false,
      description: 'Create health id using mobile Authentication.',
      operationId: 'createHealthIdByMobileUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(TxnResponseSchema)) } },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Create health id using mobile Authentication.',
      tags: ['Integrated Programs'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateHidMobileRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/mobile/generateOtp',
    describeRoute({
      deprecated: false,
      description: 'Generate mobile OTP on registrered mobile number',
      operationId: 'generateMobileOtpUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(TxnResponseSchema)) } },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Generate mobile OTP on registrered mobile number',
      tags: ['Integrated Programs'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenerateMobileOTPRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/notify/benefit',
    describeRoute({
      deprecated: false,
      description: 'Create health id using notify Benefit.',
      operationId: 'notifyBenefitUsingPOST',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(HidBenefitRequestPayloadSchema)) },
          },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Create health id using notify Benefit.',
      tags: ['Integrated Programs'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateHidNotifyBenefitRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/search/aadhaar',
    describeRoute({
      deprecated: false,
      description: 'Search health id number using aadhar or aadhar token.',
      operationId: 'findByAadharUsingPOST',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))) },
          },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Search health id number using aadhar or aadhar token.',
      tags: ['Integrated Programs'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AadharNumberRequestPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/search/healthIdNumber',
    describeRoute({
      deprecated: false,
      description: 'Search benefit using health id number',
      operationId: 'findByHealthIdUsingPOST',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(HidBenefitSearchResponsePayloadSchema)),
              ),
            },
          },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Search benefit using health id number.',
      tags: ['Integrated Programs'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(HidBenefitNameSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/update/mobile',
    describeRoute({
      deprecated: false,
      operationId: 'updateMobileInformationUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(UserDTOSchema)) } },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Update mobile number for account.',
      tags: ['Integrated Programs'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(HidUpdateMobiletRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/update/profile',
    describeRoute({
      deprecated: false,
      operationId: 'updateAccountInformationUsingPOST_1',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(UserDTOSchema)) } },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Update account information',
      tags: ['Integrated Programs'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(HidUpdateAccountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/hid/benefit/update/status',
    describeRoute({
      deprecated: false,
      description: 'Update health id status.',
      operationId: 'updateStatusUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) } },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Update health id status .',
      tags: ['Integrated Programs'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(HidStatusRequestPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/aadhaar/createHealthIdWithAadhaarOtp',
    describeRoute({
      deprecated: false,
      description: 'Verify Aadhar OTP received on registrered mobile number',
      operationId: 'verifyAadharOTPUsingPOST',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(CreateAccountJwtResponseSchema)) },
          },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Verify Aadhaar OTP on registrered mobile number to create Health ID.',
      tags: ['Registration with Aadhaar'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateAccountWithAadhaarOtpSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/aadhaar/createHealthIdWithPreVerified',
    describeRoute({
      deprecated: false,
      description: 'Create Health ID using pre-verified Aadhaar & Mobile.',
      operationId: 'createAadhaarAccountUsingPOST',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(CreateAccountJwtResponseSchema)) },
          },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Create Health ID using pre-verified Aadhaar & Mobile.',
      tags: ['Registration with Aadhaar'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateAccountWithPreVerifiedAadhaarSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/aadhaar/generateMobileOTP',
    describeRoute({
      deprecated: false,
      description: 'Generate Mobile OTP to verify mobile number.',
      operationId: 'generateMobileOTPForTxnUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(TxnResponseSchema)) } },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Generate Mobile OTP for verification.',
      tags: ['Registration with Aadhaar'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenerateMobileOTPForTxnRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/aadhaar/generateOtp',
    describeRoute({
      deprecated: false,
      description: 'Generate Aadhaar OTP on registrered mobile number',
      operationId: 'generateAadharOTPUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(TxnResponseSchema)) } },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Generate Aadhaar OTP on registrered mobile number',
      tags: ['Registration with Aadhaar'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AadharOtpGenerateRequestPayLoadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/aadhaar/resendAadhaarOtp',
    describeRoute({
      deprecated: false,
      description: 'Resend Aadhar OTP on registrered mobile number',
      operationId: 'resendAadharOTPUsingPOST',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(CreateAccountJwtResponseSchema)) },
          },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Resend Aadhaar OTP on registrered mobile number to create Health ID.',
      tags: ['Registration with Aadhaar'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ResendOTPRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/aadhaar/search/aadhar',
    describeRoute({
      deprecated: false,
      description: 'Search health id number using aadhar.',
      operationId: 'getHealthIdNumbersByAadharUsingPOST',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({})))) },
          },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Search health id number using aadhar.',
      tags: ['Registration with Aadhaar'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(AadharNumberRequestPayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/aadhaar/verifyBio',
    describeRoute({
      deprecated: false,
      description: 'Verify Aadhaar using biometrics',
      operationId: 'verifyAadharBioUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(TxnResponseSchema)) } },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Verify Aadhaar using biometrics.',
      tags: ['Registration with Aadhaar'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(VerifyAadhaarWithBioSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/aadhaar/verifyMobileOTP',
    describeRoute({
      deprecated: false,
      description: 'Verify Mobile OTP in an existing transaction.',
      operationId: 'verifyMobileOTPForTxnUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(TxnResponseSchema)) } },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Verify Mobile OTP in an existing transaction.',
      tags: ['Registration with Aadhaar'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(VerifyMobileRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/aadhaar/verifyOTP',
    describeRoute({
      deprecated: false,
      description: 'Verify Aadhaar OTP received on registrered mobile number',
      operationId: 'verifyAadharOTPOnlyUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(TxnResponseSchema)) } },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Verify Aadhaar OTP and continue for mobile verification.',
      tags: ['Registration with Aadhaar'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(VerifyAadhaarOtpSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/mobile/createHealthId',
    describeRoute({
      deprecated: false,
      operationId: 'verifyUserViaMobileUsingPOST',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(CreateAccountJwtResponseSchema)) },
          },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Create Health ID with verified mobile token',
      tags: ['Registration with mobile number'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateAccountByVerifiedMobileRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/mobile/generateOtp',
    describeRoute({
      deprecated: false,
      description: 'Generate Mobile OTP to start registration transaction.',
      operationId: 'generateMobileOTPUsingPOST_1',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(TxnResponseSchema)) } },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Generate Mobile OTP to start registration',
      tags: ['Registration with mobile number'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(GenerateMobileOTPRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/mobile/resendOtp',
    describeRoute({
      deprecated: false,
      description:
        'Resend Mobile OTP in an existing transaction in case previous OTP is not received.',
      operationId: 'resentOtpUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.Boolean)) } },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Resend Mobile OTP for Health ID registration',
      tags: ['Registration with mobile number'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ResendOTPRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/registration/mobile/verifyOtp',
    describeRoute({
      deprecated: false,
      description: 'Verify Mobile OTP in current registration transaction.',
      operationId: 'verifyMobileOTPUsingPOST',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(MobileVerificationTokenSchema)) },
          },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Verify Mobile OTP sent as part of registration transaction.',
      tags: ['Registration with mobile number'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(VerifyMobileRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/search/existsByHealthId',
    describeRoute({
      deprecated: false,
      operationId: 'searchUserByUseridUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) } },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Search a user by Health IDs.',
      tags: ['Search'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SearchByHealthIdRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/search/searchByHealthId',
    describeRoute({
      deprecated: false,
      operationId: 'searchUserByAccountUsingPOST',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(SearchResponseSingleSchema)) },
          },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Search a user by Health ID Number.',
      tags: ['Search'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SearchByHealthIdRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/search/searchByMobile',
    describeRoute({
      deprecated: false,
      operationId: 'searchUserByMobileUsingPOST',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(SearchResponseSingleSchema)) },
          },
          description: 'OK',
        },
        '201': { content: {}, description: 'Created' },
        '401': { content: {}, description: 'Unauthorized' },
        '403': { content: {}, description: 'Forbidden' },
        '404': { content: {}, description: 'Not Found' },
      },
      security: [{ Authorization: [] }, { 'X-HIP-ID': [] }],
      summary: 'Search users with a mobile number.',
      tags: ['Search'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('en-US')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SearchByMobileRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
