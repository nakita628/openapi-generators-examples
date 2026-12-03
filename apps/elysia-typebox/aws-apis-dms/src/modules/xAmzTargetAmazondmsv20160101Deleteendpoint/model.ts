import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazondmsv20160101DeleteendpointModel = {
  DeleteEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonDMSv20160101.DeleteEndpoint'),
  }),
} as const

export type XAmzTargetAmazondmsv20160101DeleteendpointModel = {
  [k in keyof typeof XAmzTargetAmazondmsv20160101DeleteendpointModel]: UnwrapSchema<
    (typeof XAmzTargetAmazondmsv20160101DeleteendpointModel)[k]
  >
}
