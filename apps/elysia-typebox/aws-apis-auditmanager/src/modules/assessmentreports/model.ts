import { t, type UnwrapSchema } from 'elysia'

export const AssessmentreportsModel = {
  ListAssessmentReportsQuery: t.Object({
    nextToken: t.Optional(
      t.String({ pattern: '^[A-Za-z0-9+\\/=]*$', minLength: 1, maxLength: 1000 }),
    ),
    maxResults: t.Optional(
      t.Integer({ minimum: 1, maximum: 1000, description: 'Max results in the page.' }),
    ),
  }),
  ListAssessmentReportsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ValidateAssessmentReportIntegrityHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ValidateAssessmentReportIntegrityBody: t.Object({
    s3RelativePath: t.String({
      pattern: "^(S|s)3:\\/\\/[a-zA-Z0-9\\-\\.\\(\\)\\'\\*\\_\\!\\/]+$",
      minLength: 1,
      maxLength: 1024,
      description:
        ' The relative path of the Amazon S3 bucket that the assessment report is stored in. ',
    }),
  }),
} as const

export type AssessmentreportsModel = {
  [k in keyof typeof AssessmentreportsModel]: UnwrapSchema<(typeof AssessmentreportsModel)[k]>
}
