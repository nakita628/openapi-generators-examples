import { t, type UnwrapSchema } from 'elysia'

export const ActionCreatevpcendpointconnectionnotificationModel = {
  GET_CreateVpcEndpointConnectionNotificationQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    ServiceId: t.Optional(t.String()),
    VpcEndpointId: t.Optional(t.String()),
    ConnectionNotificationArn: t.String(),
    ConnectionEvents: t.Array(t.String()),
    ClientToken: t.Optional(t.String()),
    Action: t.Literal('CreateVpcEndpointConnectionNotification'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateVpcEndpointConnectionNotificationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateVpcEndpointConnectionNotificationQuery: t.Object({
    Action: t.Literal('CreateVpcEndpointConnectionNotification'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateVpcEndpointConnectionNotificationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatevpcendpointconnectionnotificationModel = {
  [k in keyof typeof ActionCreatevpcendpointconnectionnotificationModel]: UnwrapSchema<
    (typeof ActionCreatevpcendpointconnectionnotificationModel)[k]
  >
}
