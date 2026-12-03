import { t, type UnwrapSchema } from 'elysia'

export const TopicsModel = {
  topicsListQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
  }),
  topicsGetParams: t.Object({ id: t.String() }),
  topicsRemoveParams: t.Object({ id: t.String() }),
  topicsUpdateParams: t.Object({ id: t.String() }),
} as const

export type TopicsModel = { [k in keyof typeof TopicsModel]: UnwrapSchema<(typeof TopicsModel)[k]> }
