import { t, type UnwrapSchema } from 'elysia'

export const AssessmentframeworksharerequestsRequesttypeModel = {
  ListAssessmentFrameworkShareRequestsQuery: t.Object({
    requestType: t.UnionEnum(['SENT', 'RECEIVED'], { default: undefined }),
    nextToken: t.Optional(
      t.String({ pattern: '^[A-Za-z0-9+\\/=]*$', minLength: 1, maxLength: 1000 }),
    ),
    maxResults: t.Optional(
      t.Integer({ minimum: 1, maximum: 1000, description: 'Max results in the page.' }),
    ),
  }),
  ListAssessmentFrameworkShareRequestsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type AssessmentframeworksharerequestsRequesttypeModel = {
  [k in keyof typeof AssessmentframeworksharerequestsRequesttypeModel]: UnwrapSchema<
    (typeof AssessmentframeworksharerequestsRequesttypeModel)[k]
  >
}
