import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetEc2windowsbarleyserviceDeleteapplicationModel = {
  DeleteApplicationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('EC2WindowsBarleyService.DeleteApplication'),
  }),
} as const

export type XAmzTargetEc2windowsbarleyserviceDeleteapplicationModel = {
  [k in keyof typeof XAmzTargetEc2windowsbarleyserviceDeleteapplicationModel]: UnwrapSchema<
    (typeof XAmzTargetEc2windowsbarleyserviceDeleteapplicationModel)[k]
  >
}
