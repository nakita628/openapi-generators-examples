import { t, type UnwrapSchema } from 'elysia'
import { S3DestinationSchema, S3SourceSchema } from '../../components/schemas'

export const SigningJobsModel = {
  DescribeSigningJobParams: t.Object({ jobId: t.String() }),
  DescribeSigningJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListSigningJobsQuery: t.Object({
    status: t.Optional(t.UnionEnum(['InProgress', 'Failed', 'Succeeded'], { default: undefined })),
    platformId: t.Optional(t.String()),
    requestedBy: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 25 })),
    nextToken: t.Optional(t.String()),
    isRevoked: t.Optional(t.Boolean()),
    signatureExpiresBefore: t.Optional(t.Date()),
    signatureExpiresAfter: t.Optional(t.Date()),
    jobInvoker: t.Optional(t.String({ pattern: '^[0-9]{12}$', minLength: 12, maxLength: 12 })),
  }),
  ListSigningJobsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartSigningJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartSigningJobBody: t.Object({
    source: t.Object(
      { s3: t.Optional(t.Intersect([S3SourceSchema, t.Unknown()])) },
      {
        description:
          'An <code>S3Source</code> object that contains information about the S3 bucket where you saved your unsigned code.',
      },
    ),
    destination: t.Object(
      { s3: t.Optional(t.Intersect([S3DestinationSchema, t.Unknown()])) },
      {
        description:
          'Points to an <code>S3Destination</code> object that contains information about your S3 bucket.',
      },
    ),
    profileName: t.String({
      pattern: '^[a-zA-Z0-9_]{2,}',
      minLength: 2,
      maxLength: 64,
      description: 'The name of the signing profile.',
    }),
    clientRequestToken: t.String({
      description:
        'String that identifies the signing request. All calls after the first that use this token return the same response as the first call.',
    }),
    profileOwner: t.Optional(
      t.String({
        pattern: '^[0-9]{12}$',
        minLength: 12,
        maxLength: 12,
        description: 'The AWS account ID of the signing profile owner.',
      }),
    ),
  }),
  RevokeSignatureParams: t.Object({ jobId: t.String() }),
  RevokeSignatureHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RevokeSignatureBody: t.Object({
    jobOwner: t.Optional(
      t.String({
        pattern: '^[0-9]{12}$',
        minLength: 12,
        maxLength: 12,
        description: 'AWS account ID of the job owner.',
      }),
    ),
    reason: t.String({
      minLength: 1,
      maxLength: 500,
      description: 'The reason for revoking the signing job.',
    }),
  }),
} as const

export type SigningJobsModel = {
  [k in keyof typeof SigningJobsModel]: UnwrapSchema<(typeof SigningJobsModel)[k]>
}
