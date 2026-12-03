import { t, type UnwrapSchema } from 'elysia'

export const DescribeworldtemplateModel = {
  DescribeWorldTemplateHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeWorldTemplateBody: t.Object({
    template: t.String({
      pattern: 'arn:.*',
      minLength: 1,
      maxLength: 1224,
      description: 'The Amazon Resource Name (arn) of the world template you want to describe.',
    }),
  }),
} as const

export type DescribeworldtemplateModel = {
  [k in keyof typeof DescribeworldtemplateModel]: UnwrapSchema<
    (typeof DescribeworldtemplateModel)[k]
  >
}
