import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AccountActivitySchema = Type.Object(
  {
    activityLevel: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACTIVITY_LEVEL_UNSPECIFIED'),
          Type.Literal('UNEVALUATED'),
          Type.Literal('UNUSUAL'),
          Type.Literal('UNKNOWN'),
          Type.Literal('TYPICAL_BASIC'),
          Type.Literal('TYPICAL_STRONG'),
        ],
        { description: 'Required. Indicates the activity level of the account.' },
      ),
    ),
  },
  {
    ref: 'AccountActivity',
    description:
      'Contains a signal helping apps differentiating between likely genuine users and likely non-genuine traffic (such as accounts being used for fraud, accounts used by automated traffic, or accounts used in device farms) based on the presence and volume of Play store activity.',
  },
)

export type AccountActivity = Static<typeof AccountActivitySchema>

export const AccountDetailsSchema = Type.Object(
  {
    accountActivity: Type.Optional(AccountActivitySchema),
    appLicensingVerdict: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('LICENSED'),
          Type.Literal('UNLICENSED'),
          Type.Literal('UNEVALUATED'),
        ],
        {
          description:
            'Required. Details about the licensing status of the user for the app in the scope.',
        },
      ),
    ),
  },
  {
    ref: 'AccountDetails',
    description:
      'Contains the account information such as the licensing status for the user in the scope.',
  },
)

export type AccountDetails = Static<typeof AccountDetailsSchema>

export const AppIntegritySchema = Type.Object(
  {
    appRecognitionVerdict: Type.Optional(
      Type.Union(
        [
          Type.Literal('UNKNOWN'),
          Type.Literal('PLAY_RECOGNIZED'),
          Type.Literal('UNRECOGNIZED_VERSION'),
          Type.Literal('UNEVALUATED'),
        ],
        { description: 'Required. Details about the app recognition verdict' },
      ),
    ),
    certificateSha256Digest: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "The SHA256 hash of the requesting app's signing certificates (base64 web-safe encoded). Set iff app_recognition_verdict != UNEVALUATED.",
      }),
    ),
    packageName: Type.Optional(
      Type.String({
        description:
          'Package name of the application under attestation. Set iff app_recognition_verdict != UNEVALUATED.',
      }),
    ),
    versionCode: Type.Optional(
      Type.String({
        description:
          'Version code of the application. Set iff app_recognition_verdict != UNEVALUATED.',
      }),
    ),
  },
  { ref: 'AppIntegrity', description: 'Contains the application integrity information.' },
)

export type AppIntegrity = Static<typeof AppIntegritySchema>

export const DecodeIntegrityTokenRequestSchema = Type.Object(
  { integrityToken: Type.Optional(Type.String({ description: 'Encoded integrity token.' })) },
  { ref: 'DecodeIntegrityTokenRequest', description: 'Request to decode the integrity token.' },
)

export type DecodeIntegrityTokenRequest = Static<typeof DecodeIntegrityTokenRequestSchema>

export const DeviceIntegritySchema = Type.Object(
  {
    deviceRecognitionVerdict: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('UNKNOWN'),
          Type.Literal('MEETS_BASIC_INTEGRITY'),
          Type.Literal('MEETS_DEVICE_INTEGRITY'),
          Type.Literal('MEETS_STRONG_INTEGRITY'),
          Type.Literal('MEETS_VIRTUAL_INTEGRITY'),
        ]),
        { description: 'Details about the integrity of the device the app is running on' },
      ),
    ),
  },
  { ref: 'DeviceIntegrity', description: 'Contains the device attestation information.' },
)

export type DeviceIntegrity = Static<typeof DeviceIntegritySchema>

export const RequestDetailsSchema = Type.Object(
  {
    nonce: Type.Optional(
      Type.String({
        description: 'Nonce that was provided in the request (which is base64 web-safe no-wrap).',
      }),
    ),
    requestHash: Type.Optional(
      Type.String({ description: 'Request hash that was provided in the request.' }),
    ),
    requestPackageName: Type.Optional(
      Type.String({
        description:
          'Required. Application package name this attestation was requested for. Note: This field makes no guarantees or promises on the caller integrity. For details on application integrity, check application_integrity.',
      }),
    ),
    timestampMillis: Type.Optional(
      Type.String({
        description: 'Required. Timestamp, in milliseconds, of the integrity application request.',
      }),
    ),
  },
  { ref: 'RequestDetails', description: 'Contains the integrity request information.' },
)

export type RequestDetails = Static<typeof RequestDetailsSchema>

export const TestingDetailsSchema = Type.Object(
  {
    isTestingResponse: Type.Optional(
      Type.Boolean({
        description:
          'Required. Indicates that the information contained in this payload is a testing response that is statically overridden for a tester.',
      }),
    ),
  },
  {
    ref: 'TestingDetails',
    description: 'Contains additional information generated for testing responses.',
  },
)

export type TestingDetails = Static<typeof TestingDetailsSchema>

export const TokenPayloadExternalSchema = Type.Object(
  {
    accountDetails: Type.Optional(AccountDetailsSchema),
    appIntegrity: Type.Optional(AppIntegritySchema),
    deviceIntegrity: Type.Optional(DeviceIntegritySchema),
    requestDetails: Type.Optional(RequestDetailsSchema),
    testingDetails: Type.Optional(TestingDetailsSchema),
  },
  {
    ref: 'TokenPayloadExternal',
    description:
      'Contains basic app information and integrity signals like device attestation and licensing details.',
  },
)

export type TokenPayloadExternal = Static<typeof TokenPayloadExternalSchema>

export const DecodeIntegrityTokenResponseSchema = Type.Object(
  { tokenPayloadExternal: Type.Optional(TokenPayloadExternalSchema) },
  {
    ref: 'DecodeIntegrityTokenResponse',
    description: 'Response containing the decoded integrity payload.',
  },
)

export type DecodeIntegrityTokenResponse = Static<typeof DecodeIntegrityTokenResponseSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
