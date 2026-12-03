import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccessTokenResponseSchemaSchema,
  MFARecoveryCodesSchemaSchema,
  MFARecoveryCodesStatusSchemaSchema,
  TOTPPhoneChallengeResponseSchema,
  WebAuthnChallengeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const factorsRouter = t.router({
  postFactors: t.procedure
    .input(
      type({
        factor_type: "'totp' | 'phone' | 'webauthn'",
        'friendly_name?': 'string',
        'issuer?': 'string.url',
        'phone?': 'string',
      }),
    )
    .output(
      type({
        'id?': 'string',
        'type?': "'totp' | 'phone' | 'webauthn'",
        'totp?': type({ 'qr_code?': 'string', 'secret?': 'string', 'uri?': 'string' }),
        'phone?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFactorsFactorIdChallenge: t.procedure
    .input(type({ factorId: 'string.uuid', 'channel?': "'sms' | 'whatsapp'" }))
    .output(type(TOTPPhoneChallengeResponseSchema).or(WebAuthnChallengeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFactorsFactorIdVerify: t.procedure
    .input(
      type({
        factorId: 'string.uuid',
        challenge_id: 'string.uuid',
        'code?': 'string',
        'webauthn?': type({
          type: type("'create' | 'request'").describe('Type of WebAuthn operation'),
          credential_response: type({}).describe('WebAuthn credential response from the client'),
        }),
      }),
    )
    .output(AccessTokenResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFactorsFactorId: t.procedure
    .input(type({ factorId: 'string.uuid' }))
    .output(type({ 'id?': 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFactorsRecoveryCodes: t.procedure.output(MFARecoveryCodesStatusSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postFactorsRecoveryCodes: t.procedure
    .input(
      type({
        'friendly_name?': type('string').describe(
          "Name shown in the user's factor list. Subject to the same per-user uniqueness rule as any other factor. Defaults to `Recovery codes` when omitted or blank.\n",
        ),
      }),
    )
    .output(MFARecoveryCodesSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFactorsRecoveryCodes: t.procedure.output(type({ 'id?': 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postFactorsRecoveryCodesVerify: t.procedure
    .input(
      type({
        code: type('string').describe(
          'The recovery code to redeem. Separators, whitespace and letter case are ignored.',
        ),
      }),
    )
    .output(AccessTokenResponseSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFactorsRecoveryCodesRegenerate: t.procedure
    .output(MFARecoveryCodesSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
