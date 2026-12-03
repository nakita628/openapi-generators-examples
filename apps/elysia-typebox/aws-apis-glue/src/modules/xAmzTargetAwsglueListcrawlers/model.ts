import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAwsglueListcrawlersModel = {
  ListCrawlersQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListCrawlersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AWSGlue.ListCrawlers'),
  }),
} as const

export type XAmzTargetAwsglueListcrawlersModel = {
  [k in keyof typeof XAmzTargetAwsglueListcrawlersModel]: UnwrapSchema<
    (typeof XAmzTargetAwsglueListcrawlersModel)[k]
  >
}
