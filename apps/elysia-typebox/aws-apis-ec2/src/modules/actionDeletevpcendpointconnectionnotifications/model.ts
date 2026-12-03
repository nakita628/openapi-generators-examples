import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletevpcendpointconnectionnotificationsModel = {
  GET_DeleteVpcEndpointConnectionNotificationsQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    ConnectionNotificationId: t.Array(t.String()),
    Action: t.Literal('DeleteVpcEndpointConnectionNotifications'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteVpcEndpointConnectionNotificationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteVpcEndpointConnectionNotificationsQuery: t.Object({
    Action: t.Literal('DeleteVpcEndpointConnectionNotifications'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteVpcEndpointConnectionNotificationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletevpcendpointconnectionnotificationsModel = {
  [k in keyof typeof ActionDeletevpcendpointconnectionnotificationsModel]: UnwrapSchema<
    (typeof ActionDeletevpcendpointconnectionnotificationsModel)[k]
  >
}
