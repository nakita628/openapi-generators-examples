import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ChallengeSchema = z
  .object({
    alternativeChallenge: z
      .string()
      .meta({
        description:
          'Challenge generated with the old signing key, the bytes representation of SignedData (this will only be present during key rotation).',
      })
      .exactOptional(),
    challenge: z
      .string()
      .meta({ description: 'Generated challenge, the bytes representation of SignedData.' })
      .exactOptional(),
  })
  .meta({ description: 'Result message for VerifiedAccess.GenerateChallenge.' })

export type Challenge = z.infer<typeof ChallengeSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const VerifyChallengeResponseRequestSchema = z
  .object({
    challengeResponse: z
      .string()
      .meta({
        description:
          'Required. The generated response to the challenge, the bytes representation of SignedData.',
      })
      .exactOptional(),
    expectedIdentity: z
      .string()
      .meta({
        description:
          "Optional. Service can optionally provide identity information about the device or user associated with the key. For an EMK, this value is the enrolled domain. For an EUK, this value is the user's email address. If present, this value will be checked against contents of the response, and verification will fail if there is no match.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Signed ChallengeResponse.' })

export type VerifyChallengeResponseRequest = z.infer<typeof VerifyChallengeResponseRequestSchema>

export const VerifyChallengeResponseResultSchema = z
  .object({
    customerId: z
      .string()
      .meta({
        description:
          'Unique customer id that this device belongs to, as defined by the Google Admin SDK at https://developers.google.com/admin-sdk/directory/v1/guides/manage-customers',
      })
      .exactOptional(),
    devicePermanentId: z
      .string()
      .meta({
        description:
          'Device permanent id is returned in this field (for the machine response only).',
      })
      .exactOptional(),
    deviceSignal: z
      .string()
      .meta({ description: 'Device signal in json string representation.' })
      .exactOptional(),
    keyTrustLevel: z
      .enum([
        'KEY_TRUST_LEVEL_UNSPECIFIED',
        'CHROME_OS_VERIFIED_MODE',
        'CHROME_OS_DEVELOPER_MODE',
        'CHROME_BROWSER_HW_KEY',
        'CHROME_BROWSER_OS_KEY',
      ])
      .meta({ description: 'Device attested key trust level.' })
      .exactOptional(),
    signedPublicKeyAndChallenge: z
      .string()
      .meta({
        description:
          'Certificate Signing Request (in the SPKAC format, base64 encoded) is returned in this field. This field will be set only if device has included CSR in its challenge response. (the option to include CSR is now available for both user and machine responses)',
      })
      .exactOptional(),
    virtualDeviceId: z
      .string()
      .meta({
        description:
          'Virtual device id of the device. The definition of virtual device id is platform-specific.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Result message for VerifiedAccess.VerifyChallengeResponse.' })

export type VerifyChallengeResponseResult = z.infer<typeof VerifyChallengeResponseResultSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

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
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: EmptySchema,
  response: ChallengeSchema,
})

export const postV2ChallengeVerifyHandler = defineHandler({
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: VerifyChallengeResponseRequestSchema,
  response: VerifyChallengeResponseResultSchema,
})
