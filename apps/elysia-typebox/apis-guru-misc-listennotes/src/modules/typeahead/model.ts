import { t, type UnwrapSchema } from 'elysia'

export const TypeaheadModel = {
  typeaheadQuery: t.Object({
    q: t.String({ examples: ['star wars'] }),
    show_podcasts: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1')]),
            t.UnionEnum([0, 1], { examples: [1], default: 0 }),
          ]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    show_genres: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1')]),
            t.UnionEnum([0, 1], { examples: [1], default: 0 }),
          ]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    safe_mode: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1')]),
            t.UnionEnum([0, 1], { examples: [0], default: 0 }),
          ]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
  }),
  typeaheadHeaders: t.Object({ 'x-listenapi-key': t.String() }),
} as const

export type TypeaheadModel = {
  [k in keyof typeof TypeaheadModel]: UnwrapSchema<(typeof TypeaheadModel)[k]>
}
