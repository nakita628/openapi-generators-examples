import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribeanalysisschemesModel = {
  GET_DescribeAnalysisSchemesQuery: t.Object({
    DomainName: t.String({
      pattern: '[a-z][a-z0-9\\-]+',
      minLength: 3,
      maxLength: 28,
      description:
        'A string that represents the name of a domain. Domain names are unique across the domains owned by an account within an AWS region. Domain names start with a letter or number and can contain the following characters: a-z (lowercase), 0-9, and - (hyphen).',
    }),
    AnalysisSchemeNames: t.Optional(
      t.Array(
        t.String({
          pattern: '[a-z][a-z0-9_]*',
          minLength: 1,
          maxLength: 64,
          description:
            'Names must begin with a letter and can contain the following characters: a-z (lowercase), 0-9, and _ (underscore).',
        }),
      ),
    ),
    Deployed: t.Optional(t.Boolean()),
    Action: t.Literal('DescribeAnalysisSchemes'),
    Version: t.Literal('2013-01-01'),
  }),
  GET_DescribeAnalysisSchemesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeAnalysisSchemesQuery: t.Object({
    Action: t.Literal('DescribeAnalysisSchemes'),
    Version: t.Literal('2013-01-01'),
  }),
  POST_DescribeAnalysisSchemesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeanalysisschemesModel = {
  [k in keyof typeof ActionDescribeanalysisschemesModel]: UnwrapSchema<
    (typeof ActionDescribeanalysisschemesModel)[k]
  >
}
