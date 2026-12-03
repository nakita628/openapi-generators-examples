import { t } from 'elysia'

export const ChallengeSchema = t.Object(
  {
    alternativeChallenge: t.Optional(
      t.String({
        format: 'byte',
        description:
          'Challenge generated with the old signing key, the bytes representation of SignedData (this will only be present during key rotation).',
      }),
    ),
    challenge: t.Optional(
      t.String({
        format: 'byte',
        description: 'Generated challenge, the bytes representation of SignedData.',
      }),
    ),
  },
  { description: 'Result message for VerifiedAccess.GenerateChallenge.' },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const VerifyChallengeResponseRequestSchema = t.Object(
  {
    challengeResponse: t.Optional(
      t.String({
        format: 'byte',
        description:
          'Required. The generated response to the challenge, the bytes representation of SignedData.',
      }),
    ),
    expectedIdentity: t.Optional(
      t.String({
        description:
          "Optional. Service can optionally provide identity information about the device or user associated with the key. For an EMK, this value is the enrolled domain. For an EUK, this value is the user's email address. If present, this value will be checked against contents of the response, and verification will fail if there is no match.",
      }),
    ),
  },
  { description: 'Signed ChallengeResponse.' },
)

export const VerifyChallengeResponseResultSchema = t.Object(
  {
    customerId: t.Optional(
      t.String({
        description:
          'Unique customer id that this device belongs to, as defined by the Google Admin SDK at https://developers.google.com/admin-sdk/directory/v1/guides/manage-customers',
      }),
    ),
    devicePermanentId: t.Optional(
      t.String({
        description:
          'Device permanent id is returned in this field (for the machine response only).',
      }),
    ),
    deviceSignal: t.Optional(
      t.String({ description: 'Device signal in json string representation.' }),
    ),
    keyTrustLevel: t.Optional(
      t.UnionEnum(
        [
          'KEY_TRUST_LEVEL_UNSPECIFIED',
          'CHROME_OS_VERIFIED_MODE',
          'CHROME_OS_DEVELOPER_MODE',
          'CHROME_BROWSER_HW_KEY',
          'CHROME_BROWSER_OS_KEY',
        ],
        { description: 'Device attested key trust level.', default: undefined },
      ),
    ),
    signedPublicKeyAndChallenge: t.Optional(
      t.String({
        description:
          'Certificate Signing Request (in the SPKAC format, base64 encoded) is returned in this field. This field will be set only if device has included CSR in its challenge response. (the option to include CSR is now available for both user and machine responses)',
      }),
    ),
    virtualDeviceId: t.Optional(
      t.String({
        description:
          'Virtual device id of the device. The definition of virtual device id is platform-specific.',
      }),
    ),
  },
  { description: 'Result message for VerifiedAccess.VerifyChallengeResponse.' },
)
