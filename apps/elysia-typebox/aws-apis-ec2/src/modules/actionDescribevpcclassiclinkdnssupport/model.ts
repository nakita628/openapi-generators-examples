import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribevpcclassiclinkdnssupportModel = {
  GET_DescribeVpcClassicLinkDnsSupportQuery: t.Object({
    MaxResults: t.Optional(t.Integer({ minimum: 5, maximum: 255 })),
    NextToken: t.Optional(t.String({ minLength: 1, maxLength: 1024 })),
    VpcIds: t.Optional(t.Array(t.String())),
    Action: t.Literal('DescribeVpcClassicLinkDnsSupport'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeVpcClassicLinkDnsSupportHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeVpcClassicLinkDnsSupportQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeVpcClassicLinkDnsSupport'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeVpcClassicLinkDnsSupportHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribevpcclassiclinkdnssupportModel = {
  [k in keyof typeof ActionDescribevpcclassiclinkdnssupportModel]: UnwrapSchema<
    (typeof ActionDescribevpcclassiclinkdnssupportModel)[k]
  >
}
