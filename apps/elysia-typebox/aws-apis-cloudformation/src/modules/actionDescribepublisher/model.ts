import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribepublisherModel = {
  GET_DescribePublisherQuery: t.Object({
    PublisherId: t.Optional(
      t.String({ pattern: '[0-9a-zA-Z]{12,40}', minLength: 1, maxLength: 40 }),
    ),
    Action: t.Literal('DescribePublisher'),
    Version: t.Literal('2010-05-15'),
  }),
  GET_DescribePublisherHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribePublisherQuery: t.Object({
    Action: t.Literal('DescribePublisher'),
    Version: t.Literal('2010-05-15'),
  }),
  POST_DescribePublisherHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribepublisherModel = {
  [k in keyof typeof ActionDescribepublisherModel]: UnwrapSchema<
    (typeof ActionDescribepublisherModel)[k]
  >
}
