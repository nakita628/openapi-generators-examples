import { t, type UnwrapSchema } from 'elysia'
import { GenreSchema } from '../../components/schemas'

export const GenresModel = {
  genres_listQuery: t.Object({
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  genres_listResponse200: t.Object({
    count: t.Integer({ maximum: 9007199254740991 }),
    next: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
    previous: t.Optional(t.Union([t.String({ format: 'uri' }), t.Null()])),
    results: t.Array(GenreSchema),
  }),
  genres_readParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type GenresModel = { [k in keyof typeof GenresModel]: UnwrapSchema<(typeof GenresModel)[k]> }
