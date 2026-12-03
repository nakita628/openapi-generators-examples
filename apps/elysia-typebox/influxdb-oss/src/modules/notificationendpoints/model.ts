import { t, type UnwrapSchema } from 'elysia'

export const NotificationendpointsModel = {
  GetNotificationEndpointsQuery: t.Object({
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 20 })),
    orgID: t.String(),
  }),
  GetNotificationEndpointsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetNotificationEndpointsIDParams: t.Object({ endpointID: t.String() }),
  GetNotificationEndpointsIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PutNotificationEndpointsIDParams: t.Object({ endpointID: t.String() }),
  PutNotificationEndpointsIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteNotificationEndpointsIDParams: t.Object({ endpointID: t.String() }),
  DeleteNotificationEndpointsIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PatchNotificationEndpointsIDParams: t.Object({ endpointID: t.String() }),
  PatchNotificationEndpointsIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetNotificationEndpointsIDLabelsParams: t.Object({ endpointID: t.String() }),
  GetNotificationEndpointsIDLabelsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostNotificationEndpointIDLabelsParams: t.Object({ endpointID: t.String() }),
  PostNotificationEndpointIDLabelsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteNotificationEndpointsIDLabelsIDParams: t.Object({
    endpointID: t.String(),
    labelID: t.String(),
  }),
  DeleteNotificationEndpointsIDLabelsIDHeaders: t.Object({
    'zap-trace-span': t.Optional(t.String()),
  }),
} as const

export type NotificationendpointsModel = {
  [k in keyof typeof NotificationendpointsModel]: UnwrapSchema<
    (typeof NotificationendpointsModel)[k]
  >
}
