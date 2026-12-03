import { Elysia } from 'elysia'
import {
  AccessTokenResponseSchemaSchema,
  CredentialCreationOptionsSchema,
  CredentialRequestOptionsSchema,
  ErrorSchemaSchema,
  IdentitySchemaSchema,
  MFAFactorSchemaSchema,
  MFARecoveryCodesSchemaSchema,
  MFARecoveryCodesStatusSchemaSchema,
  PublicKeyCredentialDescriptorSchema,
  TOTPPhoneChallengeResponseSchema,
  UserSchemaSchema,
  WebAuthnChallengeResponseSchema,
} from '../../components/schemas'
import { FactorsModel } from './model'

export const factors = new Elysia()
  .model({
    AccessTokenResponseSchema: AccessTokenResponseSchemaSchema,
    CredentialCreationOptions: CredentialCreationOptionsSchema,
    CredentialRequestOptions: CredentialRequestOptionsSchema,
    ErrorSchema: ErrorSchemaSchema,
    IdentitySchema: IdentitySchemaSchema,
    MFAFactorSchema: MFAFactorSchemaSchema,
    MFARecoveryCodesSchema: MFARecoveryCodesSchemaSchema,
    MFARecoveryCodesStatusSchema: MFARecoveryCodesStatusSchemaSchema,
    PublicKeyCredentialDescriptor: PublicKeyCredentialDescriptorSchema,
    TOTPPhoneChallengeResponse: TOTPPhoneChallengeResponseSchema,
    UserSchema: UserSchemaSchema,
    WebAuthnChallengeResponse: WebAuthnChallengeResponseSchema,
  })
  .post('/factors', ({ body }) => { throw new Error('Not implemented') }, {
    body: FactorsModel.postFactorsBody,
    response: { 200: FactorsModel.postFactorsResponse200, 400: 'ErrorSchema' },
    detail: {
      tags: ['user'],
      summary: 'Begin enrolling a new factor for MFA.',
      description:
        'Starts enrollment of a `totp`, `phone` or `webauthn` factor. Recovery codes are not enrolled through this endpoint; use `POST /factors/recovery-codes` instead.\n',
      operationId: 'postFactors',
      security: [{ APIKeyAuth: [], UserAuth: [] }],
    },
  })
  .post('/factors/:factorId/challenge', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FactorsModel.postFactorsByFactorIdChallengeParams,
    body: FactorsModel.postFactorsByFactorIdChallengeBody,
    response: {
      200: FactorsModel.postFactorsByFactorIdChallengeResponse200,
      400: 'ErrorSchema',
      429: FactorsModel.postFactorsByFactorIdChallengeResponse429,
    },
    detail: {
      tags: ['user'],
      summary: 'Create a new challenge for a MFA factor.',
      operationId: 'postFactorsByFactorIdChallenge',
      security: [{ APIKeyAuth: [], UserAuth: [] }],
    },
  })
  .post('/factors/:factorId/verify', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: FactorsModel.postFactorsByFactorIdVerifyParams,
    body: FactorsModel.postFactorsByFactorIdVerifyBody,
    response: {
      200: 'AccessTokenResponseSchema',
      400: 'ErrorSchema',
      429: FactorsModel.postFactorsByFactorIdVerifyResponse429,
    },
    detail: {
      tags: ['user'],
      summary: 'Verify a challenge on a factor.',
      operationId: 'postFactorsByFactorIdVerify',
      security: [{ APIKeyAuth: [], UserAuth: [] }],
    },
  })
  .delete('/factors/:factorId', ({ params }) => { throw new Error('Not implemented') }, {
    params: FactorsModel.deleteFactorsByFactorIdParams,
    response: {
      200: FactorsModel.deleteFactorsByFactorIdResponse200,
      400: 'ErrorSchema',
      422: 'ErrorSchema',
    },
    detail: {
      tags: ['user'],
      summary: 'Remove a MFA factor from a user.',
      operationId: 'deleteFactorsByFactorId',
      security: [{ APIKeyAuth: [], UserAuth: [] }],
    },
  })
  .get('/factors/recovery-codes', () => { throw new Error('Not implemented') }, {
    response: { 200: 'MFARecoveryCodesStatusSchema', 403: 'ErrorSchema', 404: 'ErrorSchema' },
    detail: {
      tags: ['user'],
      summary: "Get the status of the user's MFA recovery codes.",
      description:
        'Returns the recovery-code factor ID together with the total number of codes and how many are still unused. Code values are never returned after generation. Works regardless of whether recovery-code enrollment or verification is enabled on the server.\n',
      operationId: 'getFactorsRecoveryCodes',
      security: [{ APIKeyAuth: [], UserAuth: [] }],
    },
  })
  .post('/factors/recovery-codes', ({ body }) => { throw new Error('Not implemented') }, {
    body: FactorsModel.postFactorsRecoveryCodesBody,
    response: {
      200: 'MFARecoveryCodesSchema',
      400: 'ErrorSchema',
      403: 'ErrorSchema',
      422: 'ErrorSchema',
    },
    detail: {
      tags: ['user'],
      summary: "Generate the user's one-time set of MFA recovery codes.",
      description:
        "Creates a verified `recovery_code` factor together with a set of single-use codes. The plaintext codes are returned exactly once, in canonical form. Requires an AAL2 session and at least one other verified factor, because recovery codes can never be the user's only second factor. Use `POST /factors/recovery-codes/regenerate` to rotate an existing set.\n",
      operationId: 'postFactorsRecoveryCodes',
      security: [{ APIKeyAuth: [], UserAuth: [] }],
    },
  })
  .delete('/factors/recovery-codes', () => { throw new Error('Not implemented') }, {
    response: {
      200: FactorsModel.deleteFactorsRecoveryCodesResponse200,
      403: 'ErrorSchema',
      404: 'ErrorSchema',
    },
    detail: {
      tags: ['user'],
      summary: "Revoke the user's MFA recovery codes.",
      description:
        'Removes the recovery-code factor and all of its codes. Sessions that reached AAL2 with a recovery code are downgraded to AAL1. Requires an AAL2 session. Works regardless of whether recovery-code enrollment or verification is enabled on the server.\n',
      operationId: 'deleteFactorsRecoveryCodes',
      security: [{ APIKeyAuth: [], UserAuth: [] }],
    },
  })
  .post('/factors/recovery-codes/verify', ({ body }) => { throw new Error('Not implemented') }, {
    body: FactorsModel.postFactorsRecoveryCodesVerifyBody,
    response: {
      200: 'AccessTokenResponseSchema',
      400: 'ErrorSchema',
      403: 'ErrorSchema',
      422: 'ErrorSchema',
      429: 'ErrorSchema',
    },
    detail: {
      tags: ['user'],
      summary: 'Verify a recovery code and upgrade the session to AAL2.',
      description:
        'Redeems one single-use recovery code from an AAL1 session. The submitted code is normalized before comparison: whitespace and `-` separators are removed and letters are lowercased, so `K4M9-X7QP-2AB8-HT3Z` and `k4m9x7qp2ab8ht3z` are equivalent. A matched code is consumed and cannot be used again.\n',
      operationId: 'postFactorsRecoveryCodesVerify',
      security: [{ APIKeyAuth: [], UserAuth: [] }],
    },
  })
  .post('/factors/recovery-codes/regenerate', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'MFARecoveryCodesSchema',
      403: 'ErrorSchema',
      404: 'ErrorSchema',
      422: 'ErrorSchema',
    },
    detail: {
      tags: ['user'],
      summary: "Replace the user's MFA recovery codes with a new set.",
      description:
        'Atomically invalidates all existing codes, issues a fresh set and clears any active verification lockout. The new plaintext codes are returned exactly once. Requires an AAL2 session.\n',
      operationId: 'postFactorsRecoveryCodesRegenerate',
      security: [{ APIKeyAuth: [], UserAuth: [] }],
    },
  })
