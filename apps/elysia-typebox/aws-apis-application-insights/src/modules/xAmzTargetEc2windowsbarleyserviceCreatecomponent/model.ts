import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetEc2windowsbarleyserviceCreatecomponentModel = {
  CreateComponentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('EC2WindowsBarleyService.CreateComponent'),
  }),
} as const

export type XAmzTargetEc2windowsbarleyserviceCreatecomponentModel = {
  [k in keyof typeof XAmzTargetEc2windowsbarleyserviceCreatecomponentModel]: UnwrapSchema<
    (typeof XAmzTargetEc2windowsbarleyserviceCreatecomponentModel)[k]
  >
}
