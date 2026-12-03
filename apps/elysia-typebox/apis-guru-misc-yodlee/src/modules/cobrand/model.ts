import { t, type UnwrapSchema } from 'elysia'

export const CobrandModel = {
  getSubscribedEventsQuery: t.Object({
    eventName: t.Optional(
      t.UnionEnum(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES'], { default: undefined }),
    ),
  }),
  updateSubscribedEventParams: t.Object({
    eventName: t.UnionEnum(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES'], {
      default: undefined,
    }),
  }),
  createSubscriptionEventParams: t.Object({
    eventName: t.UnionEnum(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES'], {
      default: undefined,
    }),
  }),
  deleteSubscribedEventParams: t.Object({
    eventName: t.UnionEnum(['REFRESH', 'DATA_UPDATES', 'AUTO_REFRESH_UPDATES'], {
      default: undefined,
    }),
  }),
} as const

export type CobrandModel = {
  [k in keyof typeof CobrandModel]: UnwrapSchema<(typeof CobrandModel)[k]>
}
