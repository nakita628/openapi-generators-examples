import { resolver } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const AccountActivitySchema = Schema.Struct({
  activityLevel: Schema.optionalKey(
    Schema.Literals([
      'ACTIVITY_LEVEL_UNSPECIFIED',
      'UNEVALUATED',
      'UNUSUAL',
      'UNKNOWN',
      'TYPICAL_BASIC',
      'TYPICAL_STRONG',
    ]).annotate({ description: 'Required. Indicates the activity level of the account.' }),
  ),
})
  .annotate({
    description:
      'Contains a signal helping apps differentiating between likely genuine users and likely non-genuine traffic (such as accounts being used for fraud, accounts used by automated traffic, or accounts used in device farms) based on the presence and volume of Play store activity.',
  })
  .annotate({ identifier: 'AccountActivity' })

export type AccountActivity = Schema.Schema.Type<typeof AccountActivitySchema>

export const AccountDetailsSchema = Schema.Struct({
  accountActivity: Schema.optionalKey(
    AccountActivitySchema.annotate({
      description: 'Details about the account activity for the user in the scope.',
    }),
  ),
  appLicensingVerdict: Schema.optionalKey(
    Schema.Literals(['UNKNOWN', 'LICENSED', 'UNLICENSED', 'UNEVALUATED']).annotate({
      description:
        'Required. Details about the licensing status of the user for the app in the scope.',
    }),
  ),
})
  .annotate({
    description:
      'Contains the account information such as the licensing status for the user in the scope.',
  })
  .annotate({ identifier: 'AccountDetails' })

export type AccountDetails = Schema.Schema.Type<typeof AccountDetailsSchema>

export const AppIntegritySchema = Schema.Struct({
  appRecognitionVerdict: Schema.optionalKey(
    Schema.Literals(['UNKNOWN', 'PLAY_RECOGNIZED', 'UNRECOGNIZED_VERSION', 'UNEVALUATED']).annotate(
      { description: 'Required. Details about the app recognition verdict' },
    ),
  ),
  certificateSha256Digest: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The SHA256 hash of the requesting app's signing certificates (base64 web-safe encoded). Set iff app_recognition_verdict != UNEVALUATED.",
    }),
  ),
  packageName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Package name of the application under attestation. Set iff app_recognition_verdict != UNEVALUATED.',
    }),
  ),
  versionCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Version code of the application. Set iff app_recognition_verdict != UNEVALUATED.',
    }),
  ),
})
  .annotate({ description: 'Contains the application integrity information.' })
  .annotate({ identifier: 'AppIntegrity' })

export type AppIntegrity = Schema.Schema.Type<typeof AppIntegritySchema>

export const DecodeIntegrityTokenRequestSchema = Schema.Struct({
  integrityToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'Encoded integrity token.' }),
  ),
})
  .annotate({ description: 'Request to decode the integrity token.' })
  .annotate({ identifier: 'DecodeIntegrityTokenRequest' })

export type DecodeIntegrityTokenRequest = Schema.Schema.Type<
  typeof DecodeIntegrityTokenRequestSchema
>

export const DeviceIntegritySchema = Schema.Struct({
  deviceRecognitionVerdict: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'UNKNOWN',
        'MEETS_BASIC_INTEGRITY',
        'MEETS_DEVICE_INTEGRITY',
        'MEETS_STRONG_INTEGRITY',
        'MEETS_VIRTUAL_INTEGRITY',
      ]),
    ).annotate({ description: 'Details about the integrity of the device the app is running on' }),
  ),
})
  .annotate({ description: 'Contains the device attestation information.' })
  .annotate({ identifier: 'DeviceIntegrity' })

export type DeviceIntegrity = Schema.Schema.Type<typeof DeviceIntegritySchema>

export const RequestDetailsSchema = Schema.Struct({
  nonce: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Nonce that was provided in the request (which is base64 web-safe no-wrap).',
    }),
  ),
  requestHash: Schema.optionalKey(
    Schema.String.annotate({ description: 'Request hash that was provided in the request.' }),
  ),
  requestPackageName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Application package name this attestation was requested for. Note: This field makes no guarantees or promises on the caller integrity. For details on application integrity, check application_integrity.',
    }),
  ),
  timestampMillis: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Timestamp, in milliseconds, of the integrity application request.',
    }),
  ),
})
  .annotate({ description: 'Contains the integrity request information.' })
  .annotate({ identifier: 'RequestDetails' })

export type RequestDetails = Schema.Schema.Type<typeof RequestDetailsSchema>

export const TestingDetailsSchema = Schema.Struct({
  isTestingResponse: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Required. Indicates that the information contained in this payload is a testing response that is statically overridden for a tester.',
    }),
  ),
})
  .annotate({ description: 'Contains additional information generated for testing responses.' })
  .annotate({ identifier: 'TestingDetails' })

export type TestingDetails = Schema.Schema.Type<typeof TestingDetailsSchema>

export const TokenPayloadExternalSchema = Schema.Struct({
  accountDetails: Schema.optionalKey(
    AccountDetailsSchema.annotate({
      description: 'Required. Details about the Play Store account.',
    }),
  ),
  appIntegrity: Schema.optionalKey(
    AppIntegritySchema.annotate({
      description: 'Required. Details about the application integrity.',
    }),
  ),
  deviceIntegrity: Schema.optionalKey(
    DeviceIntegritySchema.annotate({
      description: 'Required. Details about the device integrity.',
    }),
  ),
  requestDetails: Schema.optionalKey(
    RequestDetailsSchema.annotate({
      description: 'Required. Details about the integrity request.',
    }),
  ),
  testingDetails: Schema.optionalKey(
    TestingDetailsSchema.annotate({
      description:
        'Indicates that this payload is generated for testing purposes and contains any additional data that is linked with testing status.',
    }),
  ),
})
  .annotate({
    description:
      'Contains basic app information and integrity signals like device attestation and licensing details.',
  })
  .annotate({ identifier: 'TokenPayloadExternal' })

export type TokenPayloadExternal = Schema.Schema.Type<typeof TokenPayloadExternalSchema>

export const DecodeIntegrityTokenResponseSchema = Schema.Struct({
  tokenPayloadExternal: Schema.optionalKey(
    TokenPayloadExternalSchema.annotate({
      description: 'Plain token payload generated from the decoded integrity token.',
    }),
  ),
})
  .annotate({ description: 'Response containing the decoded integrity payload.' })
  .annotate({ identifier: 'DecodeIntegrityTokenResponse' })

export type DecodeIntegrityTokenResponse = Schema.Schema.Type<
  typeof DecodeIntegrityTokenResponseSchema
>

export const XgafvParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.Literals(['1', '2'])))
export const AccessTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AltParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['json', 'media', 'proto'])),
)
export const CallbackParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FieldsParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const KeyParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const OauthTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PrettyPrintParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const QuotaUserParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadTypeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const UploadProtocolParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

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
