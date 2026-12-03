import { t, type UnwrapSchema } from 'elysia'

export const AssessmentframeworksharerequestsModel = {
  UpdateAssessmentFrameworkShareParams: t.Object({
    requestId: t.String({
      pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  UpdateAssessmentFrameworkShareHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateAssessmentFrameworkShareBody: t.Object({
    requestType: t.UnionEnum(['SENT', 'RECEIVED'], {
      description: 'Specifies whether the share request is a sent request or a received request.',
      default: undefined,
    }),
    action: t.UnionEnum(['ACCEPT', 'DECLINE', 'REVOKE'], {
      description: 'Specifies the update action for the share request.',
      default: undefined,
    }),
  }),
} as const

export type AssessmentframeworksharerequestsModel = {
  [k in keyof typeof AssessmentframeworksharerequestsModel]: UnwrapSchema<
    (typeof AssessmentframeworksharerequestsModel)[k]
  >
}
