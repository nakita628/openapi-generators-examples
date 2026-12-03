import { t, type UnwrapSchema } from 'elysia'

export const V2logginglevelTargettypeTargetnameModel = {
  DeleteV2LoggingLevelQuery: t.Object({
    targetType: t.UnionEnum(['DEFAULT', 'THING_GROUP', 'CLIENT_ID', 'SOURCE_IP', 'PRINCIPAL_ID'], {
      default: undefined,
    }),
    targetName: t.String(),
  }),
  DeleteV2LoggingLevelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type V2logginglevelTargettypeTargetnameModel = {
  [k in keyof typeof V2logginglevelTargettypeTargetnameModel]: UnwrapSchema<
    (typeof V2logginglevelTargettypeTargetnameModel)[k]
  >
}
