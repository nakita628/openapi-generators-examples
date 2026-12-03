import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetEc2windowsbarleyserviceListlogpatternsetsModel = {
  ListLogPatternSetsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListLogPatternSetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('EC2WindowsBarleyService.ListLogPatternSets'),
  }),
} as const

export type XAmzTargetEc2windowsbarleyserviceListlogpatternsetsModel = {
  [k in keyof typeof XAmzTargetEc2windowsbarleyserviceListlogpatternsetsModel]: UnwrapSchema<
    (typeof XAmzTargetEc2windowsbarleyserviceListlogpatternsetsModel)[k]
  >
}
