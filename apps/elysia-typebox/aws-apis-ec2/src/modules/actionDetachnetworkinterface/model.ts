import { t, type UnwrapSchema } from 'elysia'

export const ActionDetachnetworkinterfaceModel = {
  GET_DetachNetworkInterfaceQuery: t.Object({
    AttachmentId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Force: t.Optional(t.Boolean()),
    Action: t.Literal('DetachNetworkInterface'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DetachNetworkInterfaceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DetachNetworkInterfaceQuery: t.Object({
    Action: t.Literal('DetachNetworkInterface'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DetachNetworkInterfaceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDetachnetworkinterfaceModel = {
  [k in keyof typeof ActionDetachnetworkinterfaceModel]: UnwrapSchema<
    (typeof ActionDetachnetworkinterfaceModel)[k]
  >
}
