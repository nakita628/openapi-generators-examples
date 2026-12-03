import { t, type UnwrapSchema } from 'elysia'

export const CodereviewsTypeModel = {
  ListCodeReviewsQuery: t.Object({
    ProviderTypes: t.Optional(
      t.Array(
        t.UnionEnum(['CodeCommit', 'GitHub', 'Bitbucket', 'GitHubEnterpriseServer', 'S3Bucket'], {
          default: undefined,
        }),
        { minItems: 1, maxItems: 3 },
      ),
    ),
    States: t.Optional(
      t.Array(t.UnionEnum(['Completed', 'Pending', 'Failed', 'Deleting'], { default: undefined }), {
        minItems: 1,
        maxItems: 3,
      }),
    ),
    RepositoryNames: t.Optional(
      t.Array(t.String({ pattern: '^\\S[\\w.-]*$', minLength: 1, maxLength: 100 }), {
        minItems: 1,
        maxItems: 100,
      }),
    ),
    Type: t.UnionEnum(['PullRequest', 'RepositoryAnalysis'], { default: undefined }),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    NextToken: t.Optional(t.String({ minLength: 1, maxLength: 2048 })),
  }),
  ListCodeReviewsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type CodereviewsTypeModel = {
  [k in keyof typeof CodereviewsTypeModel]: UnwrapSchema<(typeof CodereviewsTypeModel)[k]>
}
