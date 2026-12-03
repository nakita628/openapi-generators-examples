import { t, type UnwrapSchema } from 'elysia'

export const DeletestreamModel = {
  DeleteStreamHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteStreamBody: t.Object({
    StreamARN: t.String({
      pattern: 'arn:[a-z\\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+/[a-zA-Z0-9_.-]+/[0-9]+',
      minLength: 1,
      maxLength: 1024,
      description: 'The Amazon Resource Name (ARN) of the stream that you want to delete. ',
    }),
    CurrentVersion: t.Optional(
      t.String({
        pattern: '[a-zA-Z0-9]+',
        minLength: 1,
        maxLength: 64,
        description:
          '<p>Optional: The version of the stream that you want to delete. </p> <p>Specify the version as a safeguard to ensure that your are deleting the correct stream. To get the stream version, use the <code>DescribeStream</code> API.</p> <p>If not specified, only the <code>CreationTime</code> is checked before deleting the stream.</p>',
      }),
    ),
  }),
} as const

export type DeletestreamModel = {
  [k in keyof typeof DeletestreamModel]: UnwrapSchema<(typeof DeletestreamModel)[k]>
}
