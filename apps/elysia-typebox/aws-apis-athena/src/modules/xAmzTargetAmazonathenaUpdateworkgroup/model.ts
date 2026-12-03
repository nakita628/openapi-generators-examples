import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazonathenaUpdateworkgroupModel = {
  UpdateWorkGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonAthena.UpdateWorkGroup'),
  }),
} as const

export type XAmzTargetAmazonathenaUpdateworkgroupModel = {
  [k in keyof typeof XAmzTargetAmazonathenaUpdateworkgroupModel]: UnwrapSchema<
    (typeof XAmzTargetAmazonathenaUpdateworkgroupModel)[k]
  >
}
