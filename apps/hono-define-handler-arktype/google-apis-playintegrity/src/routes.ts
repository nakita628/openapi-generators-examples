import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AccountActivitySchema = type({
  'activityLevel?': type(
    "'ACTIVITY_LEVEL_UNSPECIFIED' | 'UNEVALUATED' | 'UNUSUAL' | 'UNKNOWN' | 'TYPICAL_BASIC' | 'TYPICAL_STRONG'",
  ).describe('Required. Indicates the activity level of the account.'),
}).describe(
  'Contains a signal helping apps differentiating between likely genuine users and likely non-genuine traffic (such as accounts being used for fraud, accounts used by automated traffic, or accounts used in device farms) based on the presence and volume of Play store activity.',
)

export type AccountActivity = typeof AccountActivitySchema.infer

export const AccountDetailsSchema = type({
  'accountActivity?': AccountActivitySchema.describe(
    'Details about the account activity for the user in the scope.',
  ),
  'appLicensingVerdict?': type("'UNKNOWN' | 'LICENSED' | 'UNLICENSED' | 'UNEVALUATED'").describe(
    'Required. Details about the licensing status of the user for the app in the scope.',
  ),
}).describe(
  'Contains the account information such as the licensing status for the user in the scope.',
)

export type AccountDetails = typeof AccountDetailsSchema.infer

export const AppIntegritySchema = type({
  'appRecognitionVerdict?': type(
    "'UNKNOWN' | 'PLAY_RECOGNIZED' | 'UNRECOGNIZED_VERSION' | 'UNEVALUATED'",
  ).describe('Required. Details about the app recognition verdict'),
  'certificateSha256Digest?': type('string[]').describe(
    "The SHA256 hash of the requesting app's signing certificates (base64 web-safe encoded). Set iff app_recognition_verdict != UNEVALUATED.",
  ),
  'packageName?': type('string').describe(
    'Package name of the application under attestation. Set iff app_recognition_verdict != UNEVALUATED.',
  ),
  'versionCode?': type('string').describe(
    'Version code of the application. Set iff app_recognition_verdict != UNEVALUATED.',
  ),
}).describe('Contains the application integrity information.')

export type AppIntegrity = typeof AppIntegritySchema.infer

export const DecodeIntegrityTokenRequestSchema = type({
  'integrityToken?': type('string').describe('Encoded integrity token.'),
}).describe('Request to decode the integrity token.')

export type DecodeIntegrityTokenRequest = typeof DecodeIntegrityTokenRequestSchema.infer

export const DeviceIntegritySchema = type({
  'deviceRecognitionVerdict?': type(
    "'UNKNOWN' | 'MEETS_BASIC_INTEGRITY' | 'MEETS_DEVICE_INTEGRITY' | 'MEETS_STRONG_INTEGRITY' | 'MEETS_VIRTUAL_INTEGRITY'",
  )
    .array()
    .describe('Details about the integrity of the device the app is running on'),
}).describe('Contains the device attestation information.')

export type DeviceIntegrity = typeof DeviceIntegritySchema.infer

export const RequestDetailsSchema = type({
  'nonce?': type('string').describe(
    'Nonce that was provided in the request (which is base64 web-safe no-wrap).',
  ),
  'requestHash?': type('string').describe('Request hash that was provided in the request.'),
  'requestPackageName?': type('string').describe(
    'Required. Application package name this attestation was requested for. Note: This field makes no guarantees or promises on the caller integrity. For details on application integrity, check application_integrity.',
  ),
  'timestampMillis?': type('string').describe(
    'Required. Timestamp, in milliseconds, of the integrity application request.',
  ),
}).describe('Contains the integrity request information.')

export type RequestDetails = typeof RequestDetailsSchema.infer

export const TestingDetailsSchema = type({
  'isTestingResponse?': type('boolean').describe(
    'Required. Indicates that the information contained in this payload is a testing response that is statically overridden for a tester.',
  ),
}).describe('Contains additional information generated for testing responses.')

export type TestingDetails = typeof TestingDetailsSchema.infer

export const TokenPayloadExternalSchema = type({
  'accountDetails?': AccountDetailsSchema.describe(
    'Required. Details about the Play Store account.',
  ),
  'appIntegrity?': AppIntegritySchema.describe(
    'Required. Details about the application integrity.',
  ),
  'deviceIntegrity?': DeviceIntegritySchema.describe(
    'Required. Details about the device integrity.',
  ),
  'requestDetails?': RequestDetailsSchema.describe(
    'Required. Details about the integrity request.',
  ),
  'testingDetails?': TestingDetailsSchema.describe(
    'Indicates that this payload is generated for testing purposes and contains any additional data that is linked with testing status.',
  ),
}).describe(
  'Contains basic app information and integrity signals like device attestation and licensing details.',
)

export type TokenPayloadExternal = typeof TokenPayloadExternalSchema.infer

export const DecodeIntegrityTokenResponseSchema = type({
  'tokenPayloadExternal?': TokenPayloadExternalSchema.describe(
    'Plain token payload generated from the decoded integrity token.',
  ),
}).describe('Response containing the decoded integrity payload.')

export type DecodeIntegrityTokenResponse = typeof DecodeIntegrityTokenResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/playintegrity':
          'Private Service: https://www.googleapis.com/auth/playintegrity',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/playintegrity':
          'Private Service: https://www.googleapis.com/auth/playintegrity',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const postV1PackageNameDecodeIntegrityTokenHandler = defineHandler({
  param: { '~standard': type({ packageName: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': DecodeIntegrityTokenRequestSchema['~standard'] },
  response: { '~standard': DecodeIntegrityTokenResponseSchema['~standard'] },
})
