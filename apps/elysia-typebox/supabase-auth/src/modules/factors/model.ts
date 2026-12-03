import { t, type UnwrapSchema } from 'elysia'
import {
  TOTPPhoneChallengeResponseSchema,
  WebAuthnChallengeResponseSchema,
} from '../../components/schemas'

export const FactorsModel = {
  postFactorsBody: t.Object({
    factor_type: t.UnionEnum(['totp', 'phone', 'webauthn'], { default: undefined }),
    friendly_name: t.Optional(t.String()),
    issuer: t.Optional(t.String({ format: 'uri' })),
    phone: t.Optional(t.String()),
  }),
  postFactorsResponse200: t.Object({
    id: t.Optional(t.String()),
    type: t.Optional(t.UnionEnum(['totp', 'phone', 'webauthn'], { default: undefined })),
    totp: t.Optional(
      t.Object({
        qr_code: t.Optional(t.String()),
        secret: t.Optional(t.String()),
        uri: t.Optional(t.String()),
      }),
    ),
    phone: t.Optional(t.String()),
  }),
  postFactorsByFactorIdChallengeParams: t.Object({ factorId: t.String({ format: 'uuid' }) }),
  postFactorsByFactorIdChallengeBody: t.Object({
    channel: t.Optional(t.UnionEnum(['sms', 'whatsapp'], { default: undefined })),
  }),
  postFactorsByFactorIdChallengeResponse200: t.Union([
    TOTPPhoneChallengeResponseSchema,
    WebAuthnChallengeResponseSchema,
  ]),
  postFactorsByFactorIdChallengeResponse429: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 429 })),
    msg: t.Optional(
      t.String({
        example: 'Too many requests. Please try again in a few seconds.',
        description:
          'A basic message describing the rate limit breach. Do not use as an error code identifier.',
      }),
    ),
  }),
  postFactorsByFactorIdVerifyParams: t.Object({ factorId: t.String({ format: 'uuid' }) }),
  postFactorsByFactorIdVerifyBody: t.Object({
    challenge_id: t.String({ format: 'uuid' }),
    code: t.Optional(t.String()),
    webauthn: t.Optional(
      t.Object({
        type: t.UnionEnum(['create', 'request'], {
          description: 'Type of WebAuthn operation',
          default: undefined,
        }),
        credential_response: t.Object(
          {},
          { description: 'WebAuthn credential response from the client' },
        ),
      }),
    ),
  }),
  postFactorsByFactorIdVerifyResponse429: t.Object({
    code: t.Optional(t.Integer({ maximum: 9007199254740991, example: 429 })),
    msg: t.Optional(
      t.String({
        example: 'Too many requests. Please try again in a few seconds.',
        description:
          'A basic message describing the rate limit breach. Do not use as an error code identifier.',
      }),
    ),
  }),
  deleteFactorsByFactorIdParams: t.Object({ factorId: t.String({ format: 'uuid' }) }),
  deleteFactorsByFactorIdResponse200: t.Object({
    id: t.Optional(t.String({ format: 'uuid', example: '2b306a77-21dc-4110-ba71-537cb56b9e98' })),
  }),
  postFactorsRecoveryCodesBody: t.Object({
    friendly_name: t.Optional(
      t.String({
        description:
          "Name shown in the user's factor list. Subject to the same per-user uniqueness rule as any other factor. Defaults to `Recovery codes` when omitted or blank.\n",
      }),
    ),
  }),
  deleteFactorsRecoveryCodesResponse200: t.Object({
    id: t.Optional(t.String({ format: 'uuid', example: '2b306a77-21dc-4110-ba71-537cb56b9e98' })),
  }),
  postFactorsRecoveryCodesVerifyBody: t.Object({
    code: t.String({
      example: 'K4M9-X7QP-2AB8-HT3Z',
      description:
        'The recovery code to redeem. Separators, whitespace and letter case are ignored.',
    }),
  }),
} as const

export type FactorsModel = {
  [k in keyof typeof FactorsModel]: UnwrapSchema<(typeof FactorsModel)[k]>
}
