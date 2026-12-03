import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AccountActivitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        activityLevel: v.pipe(
          v.picklist([
            'ACTIVITY_LEVEL_UNSPECIFIED',
            'UNEVALUATED',
            'UNUSUAL',
            'UNKNOWN',
            'TYPICAL_BASIC',
            'TYPICAL_STRONG',
          ]),
          v.description('Required. Indicates the activity level of the account.'),
        ),
      }),
    ),
    v.description(
      'Contains a signal helping apps differentiating between likely genuine users and likely non-genuine traffic (such as accounts being used for fraud, accounts used by automated traffic, or accounts used in device farms) based on the presence and volume of Play store activity.',
    ),
  ),
  v.metadata({ ref: 'AccountActivity' }),
)

export type AccountActivity = v.InferOutput<typeof AccountActivitySchema>

export const AccountDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        accountActivity: v.pipe(
          AccountActivitySchema,
          v.description('Details about the account activity for the user in the scope.'),
        ),
        appLicensingVerdict: v.pipe(
          v.picklist(['UNKNOWN', 'LICENSED', 'UNLICENSED', 'UNEVALUATED']),
          v.description(
            'Required. Details about the licensing status of the user for the app in the scope.',
          ),
        ),
      }),
    ),
    v.description(
      'Contains the account information such as the licensing status for the user in the scope.',
    ),
  ),
  v.metadata({ ref: 'AccountDetails' }),
)

export type AccountDetails = v.InferOutput<typeof AccountDetailsSchema>

export const AppIntegritySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        appRecognitionVerdict: v.pipe(
          v.picklist(['UNKNOWN', 'PLAY_RECOGNIZED', 'UNRECOGNIZED_VERSION', 'UNEVALUATED']),
          v.description('Required. Details about the app recognition verdict'),
        ),
        certificateSha256Digest: v.pipe(
          v.array(v.string()),
          v.description(
            "The SHA256 hash of the requesting app's signing certificates (base64 web-safe encoded). Set iff app_recognition_verdict != UNEVALUATED.",
          ),
        ),
        packageName: v.pipe(
          v.string(),
          v.description(
            'Package name of the application under attestation. Set iff app_recognition_verdict != UNEVALUATED.',
          ),
        ),
        versionCode: v.pipe(
          v.string(),
          v.description(
            'Version code of the application. Set iff app_recognition_verdict != UNEVALUATED.',
          ),
        ),
      }),
    ),
    v.description('Contains the application integrity information.'),
  ),
  v.metadata({ ref: 'AppIntegrity' }),
)

export type AppIntegrity = v.InferOutput<typeof AppIntegritySchema>

export const DecodeIntegrityTokenRequestSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ integrityToken: v.pipe(v.string(), v.description('Encoded integrity token.')) }),
    ),
    v.description('Request to decode the integrity token.'),
  ),
  v.metadata({ ref: 'DecodeIntegrityTokenRequest' }),
)

export type DecodeIntegrityTokenRequest = v.InferOutput<typeof DecodeIntegrityTokenRequestSchema>

export const DeviceIntegritySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deviceRecognitionVerdict: v.pipe(
          v.array(
            v.picklist([
              'UNKNOWN',
              'MEETS_BASIC_INTEGRITY',
              'MEETS_DEVICE_INTEGRITY',
              'MEETS_STRONG_INTEGRITY',
              'MEETS_VIRTUAL_INTEGRITY',
            ]),
          ),
          v.description('Details about the integrity of the device the app is running on'),
        ),
      }),
    ),
    v.description('Contains the device attestation information.'),
  ),
  v.metadata({ ref: 'DeviceIntegrity' }),
)

export type DeviceIntegrity = v.InferOutput<typeof DeviceIntegritySchema>

export const RequestDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nonce: v.pipe(
          v.string(),
          v.description(
            'Nonce that was provided in the request (which is base64 web-safe no-wrap).',
          ),
        ),
        requestHash: v.pipe(
          v.string(),
          v.description('Request hash that was provided in the request.'),
        ),
        requestPackageName: v.pipe(
          v.string(),
          v.description(
            'Required. Application package name this attestation was requested for. Note: This field makes no guarantees or promises on the caller integrity. For details on application integrity, check application_integrity.',
          ),
        ),
        timestampMillis: v.pipe(
          v.string(),
          v.description(
            'Required. Timestamp, in milliseconds, of the integrity application request.',
          ),
        ),
      }),
    ),
    v.description('Contains the integrity request information.'),
  ),
  v.metadata({ ref: 'RequestDetails' }),
)

export type RequestDetails = v.InferOutput<typeof RequestDetailsSchema>

export const TestingDetailsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        isTestingResponse: v.pipe(
          v.boolean(),
          v.description(
            'Required. Indicates that the information contained in this payload is a testing response that is statically overridden for a tester.',
          ),
        ),
      }),
    ),
    v.description('Contains additional information generated for testing responses.'),
  ),
  v.metadata({ ref: 'TestingDetails' }),
)

export type TestingDetails = v.InferOutput<typeof TestingDetailsSchema>

export const TokenPayloadExternalSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        accountDetails: v.pipe(
          AccountDetailsSchema,
          v.description('Required. Details about the Play Store account.'),
        ),
        appIntegrity: v.pipe(
          AppIntegritySchema,
          v.description('Required. Details about the application integrity.'),
        ),
        deviceIntegrity: v.pipe(
          DeviceIntegritySchema,
          v.description('Required. Details about the device integrity.'),
        ),
        requestDetails: v.pipe(
          RequestDetailsSchema,
          v.description('Required. Details about the integrity request.'),
        ),
        testingDetails: v.pipe(
          TestingDetailsSchema,
          v.description(
            'Indicates that this payload is generated for testing purposes and contains any additional data that is linked with testing status.',
          ),
        ),
      }),
    ),
    v.description(
      'Contains basic app information and integrity signals like device attestation and licensing details.',
    ),
  ),
  v.metadata({ ref: 'TokenPayloadExternal' }),
)

export type TokenPayloadExternal = v.InferOutput<typeof TokenPayloadExternalSchema>

export const DecodeIntegrityTokenResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        tokenPayloadExternal: v.pipe(
          TokenPayloadExternalSchema,
          v.description('Plain token payload generated from the decoded integrity token.'),
        ),
      }),
    ),
    v.description('Response containing the decoded integrity payload.'),
  ),
  v.metadata({ ref: 'DecodeIntegrityTokenResponse' }),
)

export type DecodeIntegrityTokenResponse = v.InferOutput<typeof DecodeIntegrityTokenResponseSchema>

export const XgafvParamsSchema = resolver(v.picklist(['1', '2']))
export const AccessTokenParamsSchema = resolver(v.string())
export const AltParamsSchema = resolver(v.picklist(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(v.string())
export const FieldsParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(v.string())
export const OauthTokenParamsSchema = resolver(v.string())
export const PrettyPrintParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const QuotaUserParamsSchema = resolver(v.string())
export const UploadTypeParamsSchema = resolver(v.string())
export const UploadProtocolParamsSchema = resolver(v.string())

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
