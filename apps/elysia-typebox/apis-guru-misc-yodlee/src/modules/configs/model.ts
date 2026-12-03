import { t, type UnwrapSchema } from 'elysia'

export const ConfigsModel = {
  getSubscribedNotificationEventsQuery: t.Object({
    eventName: t.Optional(
      t.UnionEnum(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES'], { default: undefined }),
    ),
  }),
  updateSubscribedNotificationEventParams: t.Object({
    eventName: t.UnionEnum(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES'], {
      default: undefined,
    }),
  }),
  createSubscriptionNotificationEventParams: t.Object({
    eventName: t.UnionEnum(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES'], {
      default: undefined,
    }),
  }),
  deleteSubscribedNotificationEventParams: t.Object({
    eventName: t.UnionEnum(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES'], {
      default: undefined,
    }),
  }),
} as const

export type ConfigsModel = {
  [k in keyof typeof ConfigsModel]: UnwrapSchema<(typeof ConfigsModel)[k]>
}
