import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribeplatformversionModel = {
  GET_DescribePlatformVersionQuery: t.Object({
    PlatformArn: t.Optional(t.String()),
    Action: t.Literal('DescribePlatformVersion'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_DescribePlatformVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribePlatformVersionQuery: t.Object({
    Action: t.Literal('DescribePlatformVersion'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_DescribePlatformVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeplatformversionModel = {
  [k in keyof typeof ActionDescribeplatformversionModel]: UnwrapSchema<
    (typeof ActionDescribeplatformversionModel)[k]
  >
}
