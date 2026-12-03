import { t, type UnwrapSchema } from 'elysia'
import { AnalysisTypesSchema, RepositoryAnalysisSchema } from '../../components/schemas'

export const CodereviewsModel = {
  CreateCodeReviewHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateCodeReviewBody: t.Object({
    Name: t.String({
      pattern: '[a-zA-Z0-9-_]*',
      minLength: 1,
      maxLength: 100,
      description:
        'The name of the code review. The name of each code review in your Amazon Web Services account must be unique.',
    }),
    RepositoryAssociationArn: t.String({
      pattern:
        '^arn:aws[^:\\s]*:codeguru-reviewer:[^:\\s]+:[\\d]{12}:association:[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
      minLength: 1,
      maxLength: 1600,
      description:
        '<p>The Amazon Resource Name (ARN) of the <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_RepositoryAssociation.html">RepositoryAssociation</a> object. You can retrieve this ARN by calling <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_ListRepositoryAssociations.html">ListRepositoryAssociations</a>.</p> <p>A code review can only be created on an associated repository. This is the ARN of the associated repository.</p>',
    }),
    Type: t.Object(
      {
        RepositoryAnalysis: t.Optional(t.Intersect([RepositoryAnalysisSchema, t.Unknown()])),
        AnalysisTypes: t.Optional(t.Intersect([AnalysisTypesSchema, t.Unknown()])),
      },
      {
        description:
          '<p>The type of a code review. There are two code review types:</p> <ul> <li> <p> <code>PullRequest</code> - A code review that is automatically triggered by a pull request on an associated repository.</p> </li> <li> <p> <code>RepositoryAnalysis</code> - A code review that analyzes all code under a specified branch in an associated repository. The associated repository is specified using its ARN in <a href="https://docs.aws.amazon.com/codeguru/latest/reviewer-api/API_CreateCodeReview">CreateCodeReview</a>.</p> </li> </ul>',
      },
    ),
    ClientRequestToken: t.Optional(
      t.String({
        pattern: '^[\\w-]+$',
        minLength: 1,
        maxLength: 64,
        description:
          'Amazon CodeGuru Reviewer uses this value to prevent the accidental creation of duplicate code reviews if there are failures and retries.',
      }),
    ),
  }),
  DescribeCodeReviewParams: t.Object({
    CodeReviewArn: t.String({
      pattern: '^arn:aws[^:\\s]*:codeguru-reviewer:[^:\\s]+:[\\d]{12}:[a-z-]+:[\\w-]+$',
      minLength: 1,
      maxLength: 1600,
    }),
  }),
  DescribeCodeReviewHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListRecommendationsParams: t.Object({
    CodeReviewArn: t.String({
      pattern: '^arn:aws[^:\\s]*:codeguru-reviewer:[^:\\s]+:[\\d]{12}:[a-z-]+:[\\w-]+$',
      minLength: 1,
      maxLength: 1600,
    }),
  }),
  ListRecommendationsQuery: t.Object({
    NextToken: t.Optional(t.String({ minLength: 1, maxLength: 2048 })),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 300 })),
  }),
  ListRecommendationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type CodereviewsModel = {
  [k in keyof typeof CodereviewsModel]: UnwrapSchema<(typeof CodereviewsModel)[k]>
}
