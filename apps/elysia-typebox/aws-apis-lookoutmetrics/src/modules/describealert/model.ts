import { t, type UnwrapSchema } from 'elysia'

export const DescribealertModel = {
  DescribeAlertHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeAlertBody: t.Object({
    AlertArn: t.String({
      pattern: 'arn:([a-z\\d-]+):.*:.*:.*:.+',
      maxLength: 256,
      description: 'The ARN of the alert to describe.',
    }),
  }),
} as const

export type DescribealertModel = {
  [k in keyof typeof DescribealertModel]: UnwrapSchema<(typeof DescribealertModel)[k]>
}
