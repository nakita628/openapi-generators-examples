import { t, type UnwrapSchema } from 'elysia'

export const PlansModel = {
  getPlansByIdParams: t.Object({ id: t.String() }),
  getPlansByIdQuery: t.Object({
    device: t.Optional(t.String({ default: 'web_browser' })),
    sub: t.Optional(t.String()),
    segments: t.Optional(t.Array(t.String())),
    ff: t.Optional(
      t.Array(
        t.UnionEnum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'], { default: undefined }),
      ),
    ),
    lang: t.Optional(t.String()),
  }),
} as const

export type PlansModel = { [k in keyof typeof PlansModel]: UnwrapSchema<(typeof PlansModel)[k]> }
