import { t, type UnwrapSchema } from 'elysia'

export const TopfeedsModel = {
  getTopfeedsByTagByModeParams: t.Object({
    tag: t.String({ example: 'artificial-intelligence' }),
    mode: t.String({ example: 'new' }),
  }),
  getTopfeedsByTagByModeQuery: t.Object({
    after: t.Optional(t.Integer({ maximum: 9007199254740991, example: 10, default: 0 })),
    count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20, default: 25 })),
  }),
  getTopfeedsByTagByModeResponse200: t.Object({
    topfeeds: t.Optional(t.Array(t.String({ example: 'b2076afc4930' }))),
  }),
} as const

export type TopfeedsModel = {
  [k in keyof typeof TopfeedsModel]: UnwrapSchema<(typeof TopfeedsModel)[k]>
}
