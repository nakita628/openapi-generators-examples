import { t, type UnwrapSchema } from 'elysia'

export const ViolationsModel = {
  PutVerificationStateOnViolationParams: t.Object({
    violationId: t.String({ pattern: '[a-zA-Z0-9\\-]+', minLength: 1, maxLength: 128 }),
  }),
  PutVerificationStateOnViolationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutVerificationStateOnViolationBody: t.Object({
    verificationState: t.UnionEnum(
      ['FALSE_POSITIVE', 'BENIGN_POSITIVE', 'TRUE_POSITIVE', 'UNKNOWN'],
      { description: 'The verification state of the violation.', default: undefined },
    ),
    verificationStateDescription: t.Optional(
      t.String({
        pattern: '[^\\p{Cntrl}]*',
        maxLength: 1000,
        description: 'The description of the verification state of the violation (detect alarm).',
      }),
    ),
  }),
} as const

export type ViolationsModel = {
  [k in keyof typeof ViolationsModel]: UnwrapSchema<(typeof ViolationsModel)[k]>
}
