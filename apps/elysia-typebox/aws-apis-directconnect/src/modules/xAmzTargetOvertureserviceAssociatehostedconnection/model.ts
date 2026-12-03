import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetOvertureserviceAssociatehostedconnectionModel = {
  AssociateHostedConnectionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('OvertureService.AssociateHostedConnection'),
  }),
} as const

export type XAmzTargetOvertureserviceAssociatehostedconnectionModel = {
  [k in keyof typeof XAmzTargetOvertureserviceAssociatehostedconnectionModel]: UnwrapSchema<
    (typeof XAmzTargetOvertureserviceAssociatehostedconnectionModel)[k]
  >
}
