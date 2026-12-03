import { t, type UnwrapSchema } from 'elysia'

export const TimestagsModel = {
  getTimestagsQuery: t.Object({
    query: t.String(),
    filter: t.Optional(t.UnionEnum(['Des', 'Geo', 'Org', 'Per'], { default: undefined })),
    max: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
  }),
  getTimestagsResponse200: t.Array(t.Array(t.String())),
} as const

export type TimestagsModel = {
  [k in keyof typeof TimestagsModel]: UnwrapSchema<(typeof TimestagsModel)[k]>
}
