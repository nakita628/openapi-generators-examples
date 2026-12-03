import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const ChallengeSchema = Schema.Struct({
  alternativeChallenge: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Challenge generated with the old signing key, the bytes representation of SignedData (this will only be present during key rotation).',
    }),
  ),
  challenge: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Generated challenge, the bytes representation of SignedData.',
    }),
  ),
}).annotate({ description: 'Result message for VerifiedAccess.GenerateChallenge.' })

export type Challenge = Schema.Schema.Type<typeof ChallengeSchema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const VerifyChallengeResponseRequestSchema = Schema.Struct({
  challengeResponse: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The generated response to the challenge, the bytes representation of SignedData.',
    }),
  ),
  expectedIdentity: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. Service can optionally provide identity information about the device or user associated with the key. For an EMK, this value is the enrolled domain. For an EUK, this value is the user's email address. If present, this value will be checked against contents of the response, and verification will fail if there is no match.",
    }),
  ),
}).annotate({ description: 'Signed ChallengeResponse.' })

export type VerifyChallengeResponseRequest = Schema.Schema.Type<
  typeof VerifyChallengeResponseRequestSchema
>

export const VerifyChallengeResponseResultSchema = Schema.Struct({
  customerId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique customer id that this device belongs to, as defined by the Google Admin SDK at https://developers.google.com/admin-sdk/directory/v1/guides/manage-customers',
    }),
  ),
  devicePermanentId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Device permanent id is returned in this field (for the machine response only).',
    }),
  ),
  deviceSignal: Schema.optionalKey(
    Schema.String.annotate({ description: 'Device signal in json string representation.' }),
  ),
  keyTrustLevel: Schema.optionalKey(
    Schema.Literals([
      'KEY_TRUST_LEVEL_UNSPECIFIED',
      'CHROME_OS_VERIFIED_MODE',
      'CHROME_OS_DEVELOPER_MODE',
      'CHROME_BROWSER_HW_KEY',
      'CHROME_BROWSER_OS_KEY',
    ]).annotate({ description: 'Device attested key trust level.' }),
  ),
  signedPublicKeyAndChallenge: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Certificate Signing Request (in the SPKAC format, base64 encoded) is returned in this field. This field will be set only if device has included CSR in its challenge response. (the option to include CSR is now available for both user and machine responses)',
    }),
  ),
  virtualDeviceId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Virtual device id of the device. The definition of virtual device id is platform-specific.',
    }),
  ),
}).annotate({ description: 'Result message for VerifiedAccess.VerifyChallengeResponse.' })

export type VerifyChallengeResponseResult = Schema.Schema.Type<
  typeof VerifyChallengeResponseResultSchema
>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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

export const postV2ChallengeGenerateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EmptySchema),
  response: Schema.toStandardSchemaV1(ChallengeSchema),
})

export const postV2ChallengeVerifyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(VerifyChallengeResponseRequestSchema),
  response: Schema.toStandardSchemaV1(VerifyChallengeResponseResultSchema),
})
