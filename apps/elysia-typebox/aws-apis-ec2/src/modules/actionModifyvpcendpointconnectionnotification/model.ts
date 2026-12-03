import { t, type UnwrapSchema } from 'elysia'

export const ActionModifyvpcendpointconnectionnotificationModel = {
  GET_ModifyVpcEndpointConnectionNotificationQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    ConnectionNotificationId: t.String(),
    ConnectionNotificationArn: t.Optional(t.String()),
    ConnectionEvents: t.Optional(t.Array(t.String())),
    Action: t.Literal('ModifyVpcEndpointConnectionNotification'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyVpcEndpointConnectionNotificationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyVpcEndpointConnectionNotificationQuery: t.Object({
    Action: t.Literal('ModifyVpcEndpointConnectionNotification'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyVpcEndpointConnectionNotificationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyvpcendpointconnectionnotificationModel = {
  [k in keyof typeof ActionModifyvpcendpointconnectionnotificationModel]: UnwrapSchema<
    (typeof ActionModifyvpcendpointconnectionnotificationModel)[k]
  >
}
