import { t, type UnwrapSchema } from 'elysia'

export const ResourceModel = {
  StartResourceScanHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartResourceScanBody: t.Object({
    analyzerArn: t.String({
      pattern: '[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer/.{1,255}',
      description:
        'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to use to scan the policies applied to the specified resource.',
    }),
    resourceArn: t.String({
      pattern: 'arn:[^:]*:[^:]*:[^:]*:[^:]*:.*',
      description: 'The ARN of the resource to scan.',
    }),
    resourceOwnerAccount: t.Optional(
      t.String({
        description:
          'The Amazon Web Services account ID that owns the resource. For most Amazon Web Services resources, the owning account is the account in which the resource was created.',
      }),
    ),
  }),
} as const

export type ResourceModel = {
  [k in keyof typeof ResourceModel]: UnwrapSchema<(typeof ResourceModel)[k]>
}
