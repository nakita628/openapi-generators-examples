import { t, type UnwrapSchema } from 'elysia'

export const ConsumersModel = {
  createConsumerParams: t.Object({ groupid: t.String() }),
  seekToBeginningParams: t.Object({ groupid: t.String(), name: t.String() }),
  seekToEndParams: t.Object({ groupid: t.String(), name: t.String() }),
  listSubscriptionsParams: t.Object({ groupid: t.String(), name: t.String() }),
  subscribeParams: t.Object({ groupid: t.String(), name: t.String() }),
  unsubscribeParams: t.Object({ groupid: t.String(), name: t.String() }),
  seekParams: t.Object({ groupid: t.String(), name: t.String() }),
  assignParams: t.Object({ groupid: t.String(), name: t.String() }),
  pollParams: t.Object({ groupid: t.String(), name: t.String() }),
  pollQuery: t.Object({
    timeout: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    max_bytes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  deleteConsumerParams: t.Object({ groupid: t.String(), name: t.String() }),
  commitParams: t.Object({ groupid: t.String(), name: t.String() }),
} as const

export type ConsumersModel = {
  [k in keyof typeof ConsumersModel]: UnwrapSchema<(typeof ConsumersModel)[k]>
}
