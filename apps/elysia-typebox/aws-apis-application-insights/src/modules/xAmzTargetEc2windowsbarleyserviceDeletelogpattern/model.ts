import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetEc2windowsbarleyserviceDeletelogpatternModel = {
  DeleteLogPatternHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('EC2WindowsBarleyService.DeleteLogPattern'),
  }),
} as const

export type XAmzTargetEc2windowsbarleyserviceDeletelogpatternModel = {
  [k in keyof typeof XAmzTargetEc2windowsbarleyserviceDeletelogpatternModel]: UnwrapSchema<
    (typeof XAmzTargetEc2windowsbarleyserviceDeletelogpatternModel)[k]
  >
}
