import { t, type UnwrapSchema } from 'elysia'

export const LensesModel = {
  ListLensSharesParams: t.Object({
    LensAlias: t.String({
      minLength: 1,
      maxLength: 128,
      description:
        '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
    }),
  }),
  ListLensSharesQuery: t.Object({
    SharedWithPrefix: t.Optional(t.String({ maxLength: 100 })),
    NextToken: t.Optional(
      t.String({ description: 'The token to use to retrieve the next set of results.' }),
    ),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
    Status: t.Optional(
      t.UnionEnum(
        [
          'ACCEPTED',
          'REJECTED',
          'PENDING',
          'REVOKED',
          'EXPIRED',
          'ASSOCIATING',
          'ASSOCIATED',
          'FAILED',
        ],
        { description: 'The status of a workload share.', default: undefined },
      ),
    ),
  }),
  ListLensSharesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateLensShareParams: t.Object({
    LensAlias: t.String({
      minLength: 1,
      maxLength: 128,
      description:
        '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
    }),
  }),
  CreateLensShareHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateLensShareBody: t.Object({
    SharedWith: t.String({
      minLength: 12,
      maxLength: 2048,
      description:
        'The Amazon Web Services account ID, IAM role, organization ID, or organizational unit (OU) ID with which the workload is shared.',
    }),
    ClientRequestToken: t.String({
      description:
        '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
    }),
  }),
  CreateLensVersionParams: t.Object({
    LensAlias: t.String({
      minLength: 1,
      maxLength: 128,
      description:
        '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
    }),
  }),
  CreateLensVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateLensVersionBody: t.Object({
    LensVersion: t.String({
      minLength: 1,
      maxLength: 32,
      description: 'The version of the lens being created.',
    }),
    IsMajorVersion: t.Optional(
      t.Boolean({ description: 'Set to true if this new major lens version.' }),
    ),
    ClientRequestToken: t.String({
      description:
        '<p>A unique case-sensitive string used to ensure that this request is idempotent (executes only once).</p> <p>You should not reuse the same token for other requests. If you retry a request with the same client request token and the same parameters after the original request has completed successfully, the result of the original request is returned.</p> <important> <p>This token is listed as required, however, if you do not specify it, the Amazon Web Services SDKs automatically generate one for you. If you are not using the Amazon Web Services SDK or the CLI, you must provide this token or the request will fail.</p> </important>',
    }),
  }),
  ExportLensParams: t.Object({
    LensAlias: t.String({
      minLength: 1,
      maxLength: 128,
      description:
        '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
    }),
  }),
  ExportLensQuery: t.Object({ LensVersion: t.Optional(t.String({ minLength: 1, maxLength: 32 })) }),
  ExportLensHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetLensParams: t.Object({
    LensAlias: t.String({
      minLength: 1,
      maxLength: 128,
      description:
        '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
    }),
  }),
  GetLensQuery: t.Object({ LensVersion: t.Optional(t.String({ minLength: 1, maxLength: 32 })) }),
  GetLensHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetLensVersionDifferenceParams: t.Object({
    LensAlias: t.String({
      minLength: 1,
      maxLength: 128,
      description:
        '<p>The alias of the lens.</p> <p>For Amazon Web Services official lenses, this is either the lens alias, such as <code>serverless</code>, or the lens ARN, such as <code>arn:aws:wellarchitected:us-east-1::lens/serverless</code>. Note that some operations (such as ExportLens and CreateLensShare) are not permitted on Amazon Web Services official lenses.</p> <p>For custom lenses, this is the lens ARN, such as <code>arn:aws:wellarchitected:us-west-2:123456789012:lens/0123456789abcdef01234567890abcdef</code>. </p> <p>Each lens is identified by its <a>LensSummary$LensAlias</a>.</p>',
    }),
  }),
  GetLensVersionDifferenceQuery: t.Object({
    BaseLensVersion: t.Optional(t.String({ minLength: 1, maxLength: 32 })),
    TargetLensVersion: t.Optional(t.String({ minLength: 1, maxLength: 32 })),
  }),
  GetLensVersionDifferenceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListLensesQuery: t.Object({
    NextToken: t.Optional(
      t.String({ description: 'The token to use to retrieve the next set of results.' }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 50,
        description: 'The maximum number of results to return for this request.',
      }),
    ),
    LensType: t.Optional(
      t.UnionEnum(['AWS_OFFICIAL', 'CUSTOM_SHARED', 'CUSTOM_SELF'], { default: undefined }),
    ),
    LensStatus: t.Optional(t.UnionEnum(['ALL', 'DRAFT', 'PUBLISHED'], { default: undefined })),
    LensName: t.Optional(
      t.String({ minLength: 1, maxLength: 128, description: 'The full name of the lens.' }),
    ),
  }),
  ListLensesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type LensesModel = { [k in keyof typeof LensesModel]: UnwrapSchema<(typeof LensesModel)[k]> }
