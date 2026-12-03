import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetEc2windowsbarleyserviceCreatelogpatternModel = {
  CreateLogPatternHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('EC2WindowsBarleyService.CreateLogPattern'),
  }),
} as const

export type XAmzTargetEc2windowsbarleyserviceCreatelogpatternModel = {
  [k in keyof typeof XAmzTargetEc2windowsbarleyserviceCreatelogpatternModel]: UnwrapSchema<
    (typeof XAmzTargetEc2windowsbarleyserviceCreatelogpatternModel)[k]
  >
}
