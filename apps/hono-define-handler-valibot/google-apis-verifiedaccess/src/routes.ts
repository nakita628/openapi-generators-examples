import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ChallengeSchema = v.pipe(
  v.partial(
    v.object({
      alternativeChallenge: v.pipe(
        v.string(),
        v.description(
          'Challenge generated with the old signing key, the bytes representation of SignedData (this will only be present during key rotation).',
        ),
      ),
      challenge: v.pipe(
        v.string(),
        v.description('Generated challenge, the bytes representation of SignedData.'),
      ),
    }),
  ),
  v.description('Result message for VerifiedAccess.GenerateChallenge.'),
)

export type Challenge = v.InferOutput<typeof ChallengeSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const VerifyChallengeResponseRequestSchema = v.pipe(
  v.partial(
    v.object({
      challengeResponse: v.pipe(
        v.string(),
        v.description(
          'Required. The generated response to the challenge, the bytes representation of SignedData.',
        ),
      ),
      expectedIdentity: v.pipe(
        v.string(),
        v.description(
          "Optional. Service can optionally provide identity information about the device or user associated with the key. For an EMK, this value is the enrolled domain. For an EUK, this value is the user's email address. If present, this value will be checked against contents of the response, and verification will fail if there is no match.",
        ),
      ),
    }),
  ),
  v.description('Signed ChallengeResponse.'),
)

export type VerifyChallengeResponseRequest = v.InferOutput<
  typeof VerifyChallengeResponseRequestSchema
>

export const VerifyChallengeResponseResultSchema = v.pipe(
  v.partial(
    v.object({
      customerId: v.pipe(
        v.string(),
        v.description(
          'Unique customer id that this device belongs to, as defined by the Google Admin SDK at https://developers.google.com/admin-sdk/directory/v1/guides/manage-customers',
        ),
      ),
      devicePermanentId: v.pipe(
        v.string(),
        v.description(
          'Device permanent id is returned in this field (for the machine response only).',
        ),
      ),
      deviceSignal: v.pipe(
        v.string(),
        v.description('Device signal in json string representation.'),
      ),
      keyTrustLevel: v.pipe(
        v.picklist([
          'KEY_TRUST_LEVEL_UNSPECIFIED',
          'CHROME_OS_VERIFIED_MODE',
          'CHROME_OS_DEVELOPER_MODE',
          'CHROME_BROWSER_HW_KEY',
          'CHROME_BROWSER_OS_KEY',
        ]),
        v.description('Device attested key trust level.'),
      ),
      signedPublicKeyAndChallenge: v.pipe(
        v.string(),
        v.description(
          'Certificate Signing Request (in the SPKAC format, base64 encoded) is returned in this field. This field will be set only if device has included CSR in its challenge response. (the option to include CSR is now available for both user and machine responses)',
        ),
      ),
      virtualDeviceId: v.pipe(
        v.string(),
        v.description(
          'Virtual device id of the device. The definition of virtual device id is platform-specific.',
        ),
      ),
    }),
  ),
  v.description('Result message for VerifiedAccess.VerifyChallengeResponse.'),
)

export type VerifyChallengeResponseResult = v.InferOutput<
  typeof VerifyChallengeResponseResultSchema
>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: EmptySchema,
  response: ChallengeSchema,
})

export const postV2ChallengeVerifyHandler = defineHandler({
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: VerifyChallengeResponseRequestSchema,
  response: VerifyChallengeResponseResultSchema,
})
