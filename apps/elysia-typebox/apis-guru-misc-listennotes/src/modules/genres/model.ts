import { t, type UnwrapSchema } from 'elysia'

export const GenresModel = {
  getGenresQuery: t.Object({
    top_level_only: t.Optional(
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
  }),
  getGenresHeaders: t.Object({ 'x-listenapi-key': t.String() }),
} as const

export type GenresModel = { [k in keyof typeof GenresModel]: UnwrapSchema<(typeof GenresModel)[k]> }
