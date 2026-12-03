import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetPhotonadminproxyserviceUpdatefleetModel = {
  UpdateFleetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('PhotonAdminProxyService.UpdateFleet'),
  }),
} as const

export type XAmzTargetPhotonadminproxyserviceUpdatefleetModel = {
  [k in keyof typeof XAmzTargetPhotonadminproxyserviceUpdatefleetModel]: UnwrapSchema<
    (typeof XAmzTargetPhotonadminproxyserviceUpdatefleetModel)[k]
  >
}
