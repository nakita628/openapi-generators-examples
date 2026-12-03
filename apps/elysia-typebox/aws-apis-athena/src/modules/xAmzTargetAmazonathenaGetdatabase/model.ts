import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazonathenaGetdatabaseModel = {
  GetDatabaseHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonAthena.GetDatabase'),
  }),
} as const

export type XAmzTargetAmazonathenaGetdatabaseModel = {
  [k in keyof typeof XAmzTargetAmazonathenaGetdatabaseModel]: UnwrapSchema<
    (typeof XAmzTargetAmazonathenaGetdatabaseModel)[k]
  >
}
