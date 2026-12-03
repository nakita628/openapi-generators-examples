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

export const ChallengeSchema = Type.Object(
  {
    alternativeChallenge: Type.Optional(
      Type.String({
        description:
          'Challenge generated with the old signing key, the bytes representation of SignedData (this will only be present during key rotation).',
      }),
    ),
    challenge: Type.Optional(
      Type.String({ description: 'Generated challenge, the bytes representation of SignedData.' }),
    ),
  },
  { ref: 'Challenge', description: 'Result message for VerifiedAccess.GenerateChallenge.' },
)

export type Challenge = Static<typeof ChallengeSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const VerifyChallengeResponseRequestSchema = Type.Object(
  {
    challengeResponse: Type.Optional(
      Type.String({
        description:
          'Required. The generated response to the challenge, the bytes representation of SignedData.',
      }),
    ),
    expectedIdentity: Type.Optional(
      Type.String({
        description:
          "Optional. Service can optionally provide identity information about the device or user associated with the key. For an EMK, this value is the enrolled domain. For an EUK, this value is the user's email address. If present, this value will be checked against contents of the response, and verification will fail if there is no match.",
      }),
    ),
  },
  { ref: 'VerifyChallengeResponseRequest', description: 'Signed ChallengeResponse.' },
)

export type VerifyChallengeResponseRequest = Static<typeof VerifyChallengeResponseRequestSchema>

export const VerifyChallengeResponseResultSchema = Type.Object(
  {
    customerId: Type.Optional(
      Type.String({
        description:
          'Unique customer id that this device belongs to, as defined by the Google Admin SDK at https://developers.google.com/admin-sdk/directory/v1/guides/manage-customers',
      }),
    ),
    devicePermanentId: Type.Optional(
      Type.String({
        description:
          'Device permanent id is returned in this field (for the machine response only).',
      }),
    ),
    deviceSignal: Type.Optional(
      Type.String({ description: 'Device signal in json string representation.' }),
    ),
    keyTrustLevel: Type.Optional(
      Type.Union(
        [
          Type.Literal('KEY_TRUST_LEVEL_UNSPECIFIED'),
          Type.Literal('CHROME_OS_VERIFIED_MODE'),
          Type.Literal('CHROME_OS_DEVELOPER_MODE'),
          Type.Literal('CHROME_BROWSER_HW_KEY'),
          Type.Literal('CHROME_BROWSER_OS_KEY'),
        ],
        { description: 'Device attested key trust level.' },
      ),
    ),
    signedPublicKeyAndChallenge: Type.Optional(
      Type.String({
        description:
          'Certificate Signing Request (in the SPKAC format, base64 encoded) is returned in this field. This field will be set only if device has included CSR in its challenge response. (the option to include CSR is now available for both user and machine responses)',
      }),
    ),
    virtualDeviceId: Type.Optional(
      Type.String({
        description:
          'Virtual device id of the device. The definition of virtual device id is platform-specific.',
      }),
    ),
  },
  {
    ref: 'VerifyChallengeResponseResult',
    description: 'Result message for VerifiedAccess.VerifyChallengeResponse.',
  },
)

export type VerifyChallengeResponseResult = Static<typeof VerifyChallengeResponseResultSchema>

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
        'https://www.googleapis.com/auth/verifiedaccess': 'Verify your enterprise credentials',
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
        'https://www.googleapis.com/auth/verifiedaccess': 'Verify your enterprise credentials',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
