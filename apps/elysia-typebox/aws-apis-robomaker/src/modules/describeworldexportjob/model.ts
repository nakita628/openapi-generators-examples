import { t, type UnwrapSchema } from 'elysia'

export const DescribeworldexportjobModel = {
  DescribeWorldExportJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeWorldExportJobBody: t.Object({
    job: t.String({
      pattern: 'arn:.*',
      minLength: 1,
      maxLength: 1224,
      description: 'The Amazon Resource Name (arn) of the world export job to describe.',
    }),
  }),
} as const

export type DescribeworldexportjobModel = {
  [k in keyof typeof DescribeworldexportjobModel]: UnwrapSchema<
    (typeof DescribeworldexportjobModel)[k]
  >
}
